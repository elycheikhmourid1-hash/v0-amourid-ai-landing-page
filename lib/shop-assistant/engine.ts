// AICore Shop Assistant: the engine contract plus a free, rule-based engine.
//
// The demo on /shop-assistant runs entirely in the browser with `ruleBasedEngine`.
// No API key, no network call. To plug in a real LLM later, implement the same
// `AssistantEngine` interface (see ./llm-engine.ts) and keep `withGuardrails`
// in front of it, so policy blocks and owner hand-offs never depend on the model.

import type { CatalogItem, StoreProfile } from "./store"

export type Intent =
  | "greeting"
  | "hours"
  | "location"
  | "stock"
  | "category"
  | "deals"
  | "order"
  | "order_name"
  | "order_confirm"
  | "cancel"
  | "handoff"
  | "restricted"
  | "lead"
  | "thanks"
  | "unknown"

/** What the assistant decided to do with a message. Every turn produces exactly one. */
export type DecisionKind =
  | "auto_reply" // answered from store data
  | "needs_owner" // passed to the owner instead of guessing
  | "blocked_policy" // product the assistant must not discuss on WhatsApp
  | "order_pending" // pickup order waiting for owner approval
  | "lead_captured" // contact saved for follow-up
  | "owner_action" // the owner approved, declined, or replied personally

export type OrderLine = { itemId: string; name: string; qty: number; price: number }

export type Order = {
  id: string
  lines: OrderLine[]
  total: number
  customerName: string
  pickupAt: string
  status: "pending_owner" | "approved" | "declined"
  createdAt: string
}

export type CapturedLead = { contact: string; note: string; createdAt: string }

export type ConversationState = {
  stage: "idle" | "ordering" | "awaiting_name" | "awaiting_confirm" | "handoff"
  cart: OrderLine[]
  customerName?: string
  /** Items the customer just asked about, so "yes, hold it" works. */
  lastItemIds: string[]
  orderCount: number
}

export const initialState = (): ConversationState => ({
  stage: "idle",
  cart: [],
  lastItemIds: [],
  orderCount: 0,
})

export type EngineTurn = {
  reply: string
  intent: Intent
  confidence: number
  decision: { kind: DecisionKind; summary: string }
  state: ConversationState
  order?: Order
  lead?: CapturedLead
  quickReplies?: string[]
}

export type EngineInput = {
  message: string
  state: ConversationState
  store: StoreProfile
  now: Date
}

export interface AssistantEngine {
  /** Shown in the owner dashboard so every logged decision says what made it. */
  name: string
  respond(input: EngineInput): Promise<EngineTurn>
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const money = (n: number) => `$${n.toFixed(2)}`

const NUMBER_WORDS: Record<string, number> = {
  a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
}

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[^\p{L}\p{N}'\s.-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim()
}

function hasAny(text: string, words: string[]): boolean {
  return words.some((w) => new RegExp(`(^|[^\\p{L}])${escapeRe(w)}($|[^\\p{L}])`, "u").test(text))
}

function escapeRe(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

const ARABIC_ALIASES: Record<string, string[]> = {
  pepsi: ["بيبسي", "ببسي"],
  coke: ["كوكا", "كوكاكولا"],
  fanta: ["فانتا"],
  water: ["ماء", "مياه"],
  usbc: ["شاحن"],
}

type Mention = { item: CatalogItem; qty: number }

function findMentions(text: string, catalog: CatalogItem[]): Mention[] {
  const found: Mention[] = []
  for (const item of catalog) {
    const aliases = [...item.aliases, ...(ARABIC_ALIASES[item.id] ?? [])]
    for (const alias of aliases) {
      const re = new RegExp(`(?:(\\d+|${Object.keys(NUMBER_WORDS).join("|")})\\s+)?(?:bags? of |cans? of |bottles? of )?${escapeRe(alias)}(?:s|es)?(?![\\p{L}])`, "u")
      const m = text.match(re)
      if (m) {
        const raw = m[1]
        const qty = raw ? (Number.isNaN(Number(raw)) ? NUMBER_WORDS[raw] ?? 1 : Number(raw)) : 1
        found.push({ item, qty: Math.min(Math.max(qty, 1), 24) })
        break
      }
    }
  }
  return found
}

function toMinutes(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number)
  return h * 60 + m
}

function fmtTime(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number)
  const suffix = h >= 12 ? "pm" : "am"
  const hr = h % 12 === 0 ? 12 : h % 12
  return m ? `${hr}:${String(m).padStart(2, "0")}${suffix}` : `${hr}${suffix}`
}

export function openStatus(store: StoreProfile, now: Date): { open: boolean; text: string } {
  const today = store.hours[now.getDay()]
  const mins = now.getHours() * 60 + now.getMinutes()
  if (today && mins >= toMinutes(today.open) && mins < toMinutes(today.close)) {
    return { open: true, text: `We're open now until ${fmtTime(today.close)}.` }
  }
  if (today && mins < toMinutes(today.open)) {
    return { open: false, text: `We're closed right now and open today at ${fmtTime(today.open)}.` }
  }
  const tomorrow = store.hours[(now.getDay() + 1) % 7]
  return {
    open: false,
    text: tomorrow
      ? `We're closed right now. We open tomorrow at ${fmtTime(tomorrow.open)}.`
      : "We're closed right now.",
  }
}

function pickupTime(store: StoreProfile, now: Date): string {
  const t = new Date(now.getTime() + store.pickupMinutes * 60_000)
  const today = store.hours[now.getDay()]
  const mins = t.getHours() * 60 + t.getMinutes()
  if (today && t.getDate() === now.getDate() && mins >= toMinutes(today.open) && mins < toMinutes(today.close)) {
    return t.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
  }
  if (today && now.getHours() * 60 + now.getMinutes() < toMinutes(today.open)) {
    return `${fmtTime(today.open)} today, when we open`
  }
  const tomorrow = store.hours[(now.getDay() + 1) % 7]
  return tomorrow ? `${fmtTime(tomorrow.open)} tomorrow, when we open` : "when we next open"
}

function addToCart(cart: OrderLine[], item: CatalogItem, qty: number): OrderLine[] {
  const existing = cart.find((l) => l.itemId === item.id)
  if (existing) {
    return cart.map((l) => (l.itemId === item.id ? { ...l, qty: l.qty + qty } : l))
  }
  return [...cart, { itemId: item.id, name: item.name, qty, price: item.price }]
}

function cartSummary(cart: OrderLine[]) {
  const total = cart.reduce((s, l) => s + l.qty * l.price, 0)
  const lines = cart.map((l) => `${l.qty} × ${l.name} (${money(l.price * l.qty)})`).join(", ")
  return { total, lines }
}

function alternatives(store: StoreProfile, item: CatalogItem): CatalogItem[] {
  return store.catalog.filter((c) => c.category === item.category && c.inStock && c.id !== item.id).slice(0, 2)
}

const WORDS = {
  greeting: ["hi", "hello", "hey", "yo", "good morning", "good evening", "salam", "salaam", "hola", "bonjour", "مرحبا", "السلام"],
  hours: ["hours", "open", "opened", "close", "closing", "closed", "what time", "today", "tonight"],
  location: ["where", "address", "located", "location", "directions", "parking"],
  deals: ["deal", "deals", "special", "specials", "promo", "promos", "discount", "sale", "coupon", "offer", "offers"],
  order: ["order", "pick up", "pickup", "pick-up", "reserve", "hold", "set aside", "put aside", "i want", "i'd like", "i'll take", "get me", "buy", "add", "can i get", "save me"],
  done: ["that's it", "thats it", "that's all", "thats all", "done", "checkout", "check out", "nothing else", "no that's it"],
  yes: ["yes", "yeah", "yep", "yup", "sure", "ok", "okay", "confirm", "please do", "y", "do it", "sounds good"],
  no: ["no", "nope", "nah", "not now"],
  cancel: ["cancel", "never mind", "nevermind", "forget it", "stop"],
  handoff: ["human", "owner", "manager", "real person", "person", "talk to", "speak to", "call me", "complaint", "complain", "refund", "wrong", "broken", "return"],
  thanks: ["thanks", "thank you", "thx", "ty", "appreciate", "شكرا", "merci"],
  notify: ["notify", "let me know", "text me", "tell me when", "back in stock", "restock"],
  drinks: ["drinks", "soda", "sodas", "pop", "soft drinks", "beverages"],
  snacks: ["snacks", "snack"],
  phone: ["phone accessories", "accessories", "chargers", "cables", "phone stuff"],
  grocery: ["grocery", "groceries"],
}

const PHONE_RE = /(\+?1[\s.-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/
const EMAIL_RE = /[\w.+-]+@[\w-]+\.[\w.]+/

function turn(
  state: ConversationState,
  intent: Intent,
  confidence: number,
  kind: DecisionKind,
  summary: string,
  reply: string,
  extra: Partial<EngineTurn> = {},
): EngineTurn {
  return { reply, intent, confidence, decision: { kind, summary }, state, ...extra }
}

// ---------------------------------------------------------------------------
// Guardrails: run before ANY engine, rule-based or LLM.
// ---------------------------------------------------------------------------

/** Returns a turn if a guardrail fires, otherwise null. */
export function guardrailTurn({ message, state, store }: EngineInput): EngineTurn | null {
  const text = normalize(message)
  if (hasAny(text, store.restrictedKeywords)) {
    return turn(
      { ...state, lastItemIds: [] },
      "restricted",
      0.98,
      "blocked_policy",
      "Age-restricted product asked about on WhatsApp. Not discussed (Meta policy). No price or stock given.",
      "Sorry, I can't help with that product over chat. Please ask a team member in the store (valid ID required for age-restricted items). I'm happy to help with drinks, snacks, groceries, or phone accessories.",
      { quickReplies: ["Do you have Pepsi?", "What deals do you have?"] },
    )
  }
  if (hasAny(text, WORDS.handoff) && !hasAny(text, ["phone accessories"])) {
    return turn(
      { ...state, stage: "handoff" },
      "handoff",
      0.9,
      "needs_owner",
      `Customer asked for a person: “${message.slice(0, 80)}”. Waiting for the owner.`,
      "Got it. I've passed this to the owner, who will reply right here. During store hours that's usually within 30 minutes.",
    )
  }
  return null
}

// ---------------------------------------------------------------------------
// Rule-based engine (free, offline, deterministic)
// ---------------------------------------------------------------------------

async function respondRuleBased(input: EngineInput): Promise<EngineTurn> {
  const { message, store, now } = input
  let state = input.state
  const text = normalize(message)
  const mentions = findMentions(text, store.catalog)

  // Explicit cancel works at any stage.
  if (hasAny(text, WORDS.cancel)) {
    const had = state.cart.length > 0
    return turn(
      { ...state, stage: "idle", cart: [], lastItemIds: [] },
      "cancel",
      0.95,
      "auto_reply",
      had ? "Customer cancelled the cart before sending it." : "Customer said cancel; nothing open.",
      had ? "No problem, I cleared that order. Anything else I can help with?" : "No problem. Anything else I can help with?",
    )
  }

  // --- Order flow stages -----------------------------------------------------
  if (state.stage === "awaiting_name" && mentions.length === 0) {
    const name = message
      .replace(/^(my name is|i am|i'm|im|it's|its|name'?s|under)\s+/i, "")
      .replace(/[^\p{L}\s'.-]/gu, "")
      .trim()
      .split(/\s+/)
      .slice(0, 3)
      .join(" ")
    if (name.length >= 2) {
      const { total, lines } = cartSummary(state.cart)
      return turn(
        { ...state, stage: "awaiting_confirm", customerName: name },
        "order_name",
        0.85,
        "auto_reply",
        `Order name set to “${name}”.`,
        `Thanks, ${name}. Here's your pickup order:\n${lines}\nTotal: ${money(total)} (pay in store)\nReady around ${pickupTime(store, now)}.\n\nReply YES to send it to the store, or tell me what to change.`,
        { quickReplies: ["Yes", "Cancel"] },
      )
    }
  }

  if (state.stage === "awaiting_confirm" && mentions.length === 0) {
    if (hasAny(text, WORDS.yes)) {
      const { total } = cartSummary(state.cart)
      const orderNumber = 1001 + state.orderCount
      const order: Order = {
        id: `#${orderNumber}`,
        lines: state.cart,
        total,
        customerName: state.customerName ?? "Customer",
        pickupAt: pickupTime(store, now),
        status: "pending_owner",
        createdAt: now.toISOString(),
      }
      return turn(
        { ...initialState(), customerName: state.customerName, orderCount: state.orderCount + 1 },
        "order_confirm",
        0.95,
        "order_pending",
        `Pickup order ${order.id} for ${order.customerName}, ${money(total)}. Waiting for owner approval before confirming.`,
        `Sent! Order ${order.id} is with the store now. You'll get a confirmation here as soon as staff check it.`,
        { order },
      )
    }
    if (hasAny(text, WORDS.no)) {
      return turn(
        { ...state, stage: "ordering" },
        "order",
        0.8,
        "auto_reply",
        "Customer wants to change the order.",
        "Sure. What would you like to add or change?",
      )
    }
  }

  // --- Lead capture ------------------------------------------------------------
  const contact = message.match(EMAIL_RE)?.[0] ?? message.match(PHONE_RE)?.[0]
  if (contact) {
    const lead: CapturedLead = {
      contact,
      note: state.lastItemIds.length
        ? `Wants restock alert: ${state.lastItemIds.map((id) => store.catalog.find((c) => c.id === id)?.name).join(", ")}`
        : "Opted in to weekly deals",
      createdAt: now.toISOString(),
    }
    return turn(
      state,
      "lead",
      0.9,
      "lead_captured",
      `Saved contact ${contact} (${lead.note}).`,
      "Saved, thank you! We'll only message you about this. Reply STOP any time to opt out.",
      { lead },
    )
  }

  if (hasAny(text, WORDS.notify)) {
    return turn(
      state,
      "lead",
      0.8,
      "auto_reply",
      "Customer asked to be notified; asked for a number.",
      "Happy to. What's the best number or email to reach you?",
    )
  }

  // --- Ordering ------------------------------------------------------------------
  const wantsOrder = hasAny(text, WORDS.order)
  const saysYes = hasAny(text, WORDS.yes)

  if (wantsOrder || state.stage === "ordering" || (saysYes && state.lastItemIds.length > 0 && mentions.length === 0)) {
    let toAdd: Mention[] = mentions
    if (toAdd.length === 0 && saysYes && state.lastItemIds.length > 0) {
      toAdd = state.lastItemIds
        .map((id) => store.catalog.find((c) => c.id === id))
        .filter((c): c is CatalogItem => Boolean(c))
        .map((item) => ({ item, qty: 1 }))
    }

    if (toAdd.length > 0) {
      let cart = state.cart
      const out: string[] = []
      for (const { item, qty } of toAdd) {
        if (item.inStock) cart = addToCart(cart, item, qty)
        else out.push(item.name)
      }
      const outNote = out.length ? `\n(${out.join(", ")} ${out.length > 1 ? "are" : "is"} out of stock, so I left ${out.length > 1 ? "them" : "it"} off.)` : ""
      if (cart.length === 0) {
        return turn(
          { ...state, lastItemIds: [] },
          "order",
          0.85,
          "auto_reply",
          `Order request for out-of-stock item(s): ${out.join(", ")}.`,
          `Sorry, ${out.join(", ")} ${out.length > 1 ? "are" : "is"} out of stock right now. Want something else instead?`,
        )
      }
      const { total, lines } = cartSummary(cart)
      return turn(
        { ...state, stage: "ordering", cart, lastItemIds: [] },
        "order",
        0.9,
        "auto_reply",
        `Added to cart: ${toAdd.filter((m) => m.item.inStock).map((m) => `${m.qty} × ${m.item.name}`).join(", ") || "nothing"}.`,
        `Added. Your cart: ${lines}. Total so far ${money(total)}.${outNote}\n\nAnything else, or is that it?`,
        { quickReplies: ["That's it", "Add a Red Bull"] },
      )
    }

    if (state.stage === "ordering" && (hasAny(text, WORDS.done) || hasAny(text, WORDS.no)) && state.cart.length > 0) {
      if (state.customerName) {
        const { total, lines } = cartSummary(state.cart)
        return turn(
          { ...state, stage: "awaiting_confirm" },
          "order_name",
          0.9,
          "auto_reply",
          `Cart ready for ${state.customerName}; asked to confirm.`,
          `Here's your pickup order, ${state.customerName}:\n${lines}\nTotal: ${money(total)} (pay in store)\nReady around ${pickupTime(store, now)}.\n\nReply YES to send it to the store.`,
          { quickReplies: ["Yes", "Cancel"] },
        )
      }
      return turn(
        { ...state, stage: "awaiting_name" },
        "order",
        0.9,
        "auto_reply",
        "Cart ready; asked for a pickup name.",
        "Great. What name should I put the order under?",
      )
    }

    if (wantsOrder) {
      return turn(
        { ...state, stage: "ordering" },
        "order",
        0.75,
        "auto_reply",
        "Customer wants to order; asked what they need.",
        "Sure! What would you like for pickup? For example: “2 Pepsi and a bag of chips”.",
        { quickReplies: ["2 Pepsi and chips", "A USB-C charger"] },
      )
    }
  }

  // --- Stock and price ----------------------------------------------------------
  if (mentions.length > 0) {
    const parts = mentions.map(({ item }) => {
      if (item.inStock) {
        return `Yes, we have ${item.name}: ${money(item.price)}${item.sizes ? ` (${item.sizes})` : ""}.`
      }
      const alts = alternatives(store, item)
      return `${item.name} is out of stock right now.${alts.length ? ` We do have ${alts.map((a) => `${a.name} (${money(a.price)})`).join(" and ")}.` : ""}`
    })
    const inStock = mentions.filter((m) => m.item.inStock).map((m) => m.item.id)
    const SODAS = ["pepsi", "coke", "fanta", "sprite", "drpepper"]
    const deal = store.deals.find((d) => {
      const t = d.text.toLowerCase()
      return mentions.some(
        (m) =>
          t.includes(m.item.name.toLowerCase()) ||
          (SODAS.includes(m.item.id) && t.includes("soda")) ||
          (m.item.category === "phone" && t.includes("phone accessories")),
      )
    })
    const outOnly = inStock.length === 0
    return turn(
      { ...state, lastItemIds: outOnly ? mentions.map((m) => m.item.id) : inStock },
      "stock",
      0.92,
      "auto_reply",
      `Stock/price check: ${mentions.map((m) => `${m.item.name} (${m.item.inStock ? "in stock" : "out"})`).join(", ")}.`,
      `${parts.join("\n")}${deal ? `\nDeal: ${deal.text}.` : ""}\n\n${outOnly ? "Want a text when it's back? Just send your number." : "Want me to set it aside for pickup?"}`,
      { quickReplies: outOnly ? ["Text me when it's back"] : ["Yes, hold it for me", "What are your hours?"] },
    )
  }

  // --- Categories ------------------------------------------------------------------
  for (const cat of ["drinks", "snacks", "phone", "grocery"] as const) {
    if (hasAny(text, WORDS[cat])) {
      const items = store.catalog.filter((c) => c.category === cat && c.inStock)
      return turn(
        { ...state, lastItemIds: [] },
        "category",
        0.85,
        "auto_reply",
        `Listed in-stock ${cat}.`,
        `Here's what we have in ${cat === "phone" ? "phone accessories" : cat} right now:\n${items.map((i) => `• ${i.name} ${money(i.price)}`).join("\n")}`,
      )
    }
  }

  // --- Simple FAQs ---------------------------------------------------------------------
  if (hasAny(text, WORDS.deals)) {
    return turn(
      state,
      "deals",
      0.9,
      "auto_reply",
      "Shared this week's deals.",
      `This week's deals:\n${store.deals.map((d) => `• ${d.text}`).join("\n")}`,
      { quickReplies: ["Order 2 sodas", "Do you have Red Bull?"] },
    )
  }

  if (hasAny(text, WORDS.hours)) {
    const status = openStatus(store, now)
    return turn(
      state,
      "hours",
      0.93,
      "auto_reply",
      `Answered hours (${status.open ? "open" : "closed"} at time of message).`,
      `${status.text}\nHours: ${store.hoursText}`,
    )
  }

  if (hasAny(text, WORDS.location)) {
    return turn(state, "location", 0.9, "auto_reply", "Shared address.", `We're at ${store.address}. Free parking out front.`)
  }

  if (hasAny(text, WORDS.thanks)) {
    return turn(state, "thanks", 0.9, "auto_reply", "Customer said thanks.", "You're welcome! See you soon.")
  }

  if (hasAny(text, WORDS.greeting)) {
    return turn(
      state,
      "greeting",
      0.9,
      "auto_reply",
      "Greeted customer.",
      `Hi! This is the ${store.name} assistant. I can check stock and prices, share hours and deals, or set an order aside for pickup. What do you need?`,
      { quickReplies: ["Do you have Pepsi or Fanta?", "What are your hours?", "Any deals?"] },
    )
  }

  // --- Unknown: never guess --------------------------------------------------------------
  return turn(
    { ...state, stage: "handoff" },
    "unknown",
    0.3,
    "needs_owner",
    `Couldn't answer from store data: “${message.slice(0, 80)}”. Passed to owner instead of guessing.`,
    "I'm not sure about that one, so I've passed it to the owner rather than guess. They'll reply here soon.",
  )
}

/** Wraps any engine so guardrails always run first and their decision is final. */
export function withGuardrails(engine: AssistantEngine): AssistantEngine {
  return {
    name: engine.name,
    async respond(input) {
      return guardrailTurn(input) ?? engine.respond(input)
    },
  }
}

export const ruleBasedEngine: AssistantEngine = withGuardrails({
  name: "Rule engine (offline demo)",
  respond: respondRuleBased,
})
