"use client"

import { useEffect, useRef, useState } from "react"
import {
  Bot,
  CheckCheck,
  CheckCircle2,
  ClipboardList,
  Hand,
  RotateCcw,
  Send,
  ShieldAlert,
  Store,
  UserRound,
  XCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"
import {
  initialState,
  ruleBasedEngine,
  type AssistantEngine,
  type CapturedLead,
  type ConversationState,
  type DecisionKind,
  type Intent,
  type Order,
} from "@/lib/shop-assistant/engine"
import { DEMO_STORE } from "@/lib/shop-assistant/store"

// Swap this for createLlmEngine({ endpoint: "/api/shop-assistant" }) once a
// server route with a model key exists. The UI does not change.
const engine: AssistantEngine = ruleBasedEngine

type ChatMessage = {
  id: number
  from: "customer" | "assistant" | "owner"
  text: string
  at: string
}

type LogEntry = {
  id: number
  at: string
  customerText: string
  intent: Intent
  confidence: number
  kind: DecisionKind
  summary: string
  engine: string
}

const KIND_STYLE: Record<DecisionKind, { label: string; className: string }> = {
  auto_reply: { label: "Auto-replied", className: "border-cyan-400/60 bg-cyan-400/10 text-cyan-200" },
  needs_owner: { label: "Needs owner", className: "border-amber-400/70 bg-amber-400/15 text-amber-200" },
  blocked_policy: { label: "Blocked by policy", className: "border-red-400/60 bg-red-400/10 text-red-200" },
  order_pending: { label: "Order to approve", className: "border-purple-400/60 bg-purple-400/15 text-purple-200" },
  lead_captured: { label: "Lead saved", className: "border-emerald-400/60 bg-emerald-400/10 text-emerald-200" },
  owner_action: { label: "Owner action", className: "border-border bg-muted text-foreground" },
}

const STARTERS = [
  "Do you have Pepsi or Fanta?",
  "What are your hours?",
  "Any deals this week?",
  "I want to order for pickup",
  "Do you have Sprite?",
  "Do you sell vapes?",
  "Can I talk to the owner?",
]

const clock = () => new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })

function welcome(): ChatMessage {
  return {
    id: 0,
    from: "assistant",
    text: `Hi! You're chatting with the ${DEMO_STORE.name} assistant (demo). Ask about stock, prices, hours or deals, or order something for pickup.`,
    at: clock(),
  }
}

export function ShopAssistantDemo() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [state, setState] = useState<ConversationState>(initialState)
  const [log, setLog] = useState<LogEntry[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [leads, setLeads] = useState<CapturedLead[]>([])
  const [quickReplies, setQuickReplies] = useState<string[]>(STARTERS.slice(0, 4))
  const [input, setInput] = useState("")
  const [ownerReply, setOwnerReply] = useState("")
  const [typing, setTyping] = useState(false)
  const [tab, setTab] = useState("log")
  const nextId = useRef(1)
  const scroller = useRef<HTMLDivElement>(null)

  // Set the first message on the client so server and client clocks never mismatch.
  useEffect(() => {
    setMessages([welcome()])
  }, [])

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" })
  }, [messages, typing])

  const pushMessage = (from: ChatMessage["from"], text: string) => {
    const msg: ChatMessage = { id: nextId.current++, from, text, at: clock() }
    setMessages((m) => [...m, msg])
  }

  async function send(raw: string) {
    const text = raw.trim()
    if (!text || typing) return
    setInput("")
    setQuickReplies([])
    pushMessage("customer", text)
    setTyping(true)

    const result = await engine.respond({ message: text, state, store: DEMO_STORE, now: new Date() })
    await new Promise((r) => setTimeout(r, 450 + Math.min(result.reply.length * 6, 900)))

    setTyping(false)
    pushMessage("assistant", result.reply)
    setState(result.state)
    setQuickReplies(result.quickReplies ?? [])
    setLog((l) => [
      {
        id: nextId.current++,
        at: clock(),
        customerText: text,
        intent: result.intent,
        confidence: result.confidence,
        kind: result.decision.kind,
        summary: result.decision.summary,
        engine: engine.name,
      },
      ...l,
    ])
    if (result.order) {
      setOrders((o) => [result.order!, ...o])
      setTab("orders")
    }
    if (result.lead) setLeads((l) => [result.lead!, ...l])
    if (result.decision.kind === "needs_owner") setTab("inbox")
  }

  function ownerLog(summary: string, kind: DecisionKind = "owner_action") {
    setLog((l) => [
      {
        id: nextId.current++,
        at: clock(),
        customerText: "—",
        intent: "handoff",
        confidence: 1,
        kind,
        summary,
        engine: "Owner",
      },
      ...l,
    ])
  }

  function decideOrder(order: Order, approve: boolean) {
    setOrders((list) => list.map((o) => (o.id === order.id ? { ...o, status: approve ? "approved" : "declined" } : o)))
    if (approve) {
      pushMessage("assistant", `Good news: order ${order.id} is confirmed. It'll be ready at the counter around ${order.pickupAt}. Total $${order.total.toFixed(2)}, pay in store.`)
      ownerLog(`Owner approved order ${order.id}. Customer notified.`)
    } else {
      pushMessage("assistant", `Sorry, the store couldn't fill order ${order.id} right now. The owner will message you shortly.`)
      ownerLog(`Owner declined order ${order.id}. Customer notified.`)
    }
    setTab("log")
  }

  function sendOwnerReply() {
    const text = ownerReply.trim()
    if (!text) return
    pushMessage("owner", text)
    setOwnerReply("")
    setState((s) => ({ ...s, stage: "idle" }))
    ownerLog(`Owner replied personally: “${text.slice(0, 60)}”. Hand-off closed.`)
  }

  function reset() {
    nextId.current = 1
    setMessages([welcome()])
    setState(initialState())
    setLog([])
    setOrders([])
    setLeads([])
    setQuickReplies(STARTERS.slice(0, 4))
    setInput("")
    setTab("log")
  }

  const pending = orders.filter((o) => o.status === "pending_owner")
  const waitingOwner = state.stage === "handoff"
  const counts = log.reduce<Record<string, number>>((acc, e) => {
    acc[e.kind] = (acc[e.kind] ?? 0) + 1
    return acc
  }, {})
  const customerTurns = log.filter((e) => e.engine !== "Owner").length
  const outOfStockAsked = Array.from(
    new Set(log.flatMap((e) => Array.from(e.summary.matchAll(/([A-Za-z'. -]+) \(out\)/g), (m) => m[1].trim()))),
  )
  const approvedTotal = orders.filter((o) => o.status === "approved").reduce((s, o) => s + o.total, 0)

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)]">
      {/* ---------------- WhatsApp-style customer chat ---------------- */}
      <div className="overflow-hidden rounded-3xl border border-border bg-[#0b141a] shadow-2xl">
        <div className="flex items-center gap-3 bg-[#202c33] px-4 py-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#00a884]/20 text-[#00a884]">
            <Store className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-[#e9edef]">{DEMO_STORE.name}</p>
            <p className="text-xs text-[#8696a0]">{typing ? "typing…" : "Business account · demo"}</p>
          </div>
          <button
            type="button"
            onClick={reset}
            className="rounded-full p-2 text-[#8696a0] hover:bg-white/5 hover:text-[#e9edef]"
            aria-label="Restart demo"
            title="Restart demo"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>

        <div
          ref={scroller}
          className="flex h-[460px] flex-col gap-2 overflow-y-auto px-3 py-4"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.035) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
          aria-live="polite"
        >
          {messages.map((m) => (
            <div
              key={m.id}
              className={cn(
                "max-w-[85%] whitespace-pre-line rounded-lg px-3 py-2 text-[13.5px] leading-snug text-[#e9edef] shadow",
                m.from === "customer" ? "self-end rounded-tr-none bg-[#005c4b]" : "self-start rounded-tl-none bg-[#202c33]",
              )}
            >
              {m.from !== "customer" && (
                <p className={cn("mb-0.5 text-[11px] font-semibold", m.from === "owner" ? "text-amber-300" : "text-[#00a884]")}>
                  {m.from === "owner" ? "Owner" : "Assistant"}
                </p>
              )}
              {m.text}
              <span className="ml-2 inline-flex translate-y-0.5 items-center gap-0.5 text-[10px] text-[#8696a0]">
                {m.at}
                {m.from === "customer" && <CheckCheck className="h-3 w-3 text-[#53bdeb]" />}
              </span>
            </div>
          ))}
          {typing && (
            <div className="self-start rounded-lg rounded-tl-none bg-[#202c33] px-3 py-2">
              <span className="inline-flex gap-1">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8696a0] [animation-delay:-0.3s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8696a0] [animation-delay:-0.15s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8696a0]" />
              </span>
            </div>
          )}
        </div>

        {quickReplies.length > 0 && (
          <div className="flex flex-wrap gap-2 border-t border-white/5 bg-[#0b141a] px-3 py-2">
            {quickReplies.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => send(q)}
                className="rounded-full border border-[#00a884]/40 px-3 py-1 text-xs text-[#00a884] hover:bg-[#00a884]/10"
              >
                {q}
              </button>
            ))}
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault()
            send(input)
          }}
          className="flex items-center gap-2 bg-[#202c33] px-3 py-3"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message as the customer"
            aria-label="Message"
            className="h-10 flex-1 rounded-full bg-[#2a3942] px-4 text-sm text-[#e9edef] placeholder:text-[#8696a0] outline-none focus:ring-2 focus:ring-[#00a884]/50"
          />
          <button
            type="submit"
            disabled={!input.trim() || typing}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#00a884] text-[#0b141a] disabled:opacity-40"
            aria-label="Send"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>

      {/* ---------------- Owner dashboard ---------------- */}
      <div className="flex min-w-0 flex-col rounded-3xl glass p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">Owner dashboard</p>
            <h3 className="font-mono text-xl font-bold text-foreground">Every decision, logged</h3>
          </div>
          <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
            Engine: {engine.name}
          </span>
        </div>

        <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: "Customer messages", value: customerTurns },
            { label: "Answered alone", value: counts.auto_reply ?? 0 },
            { label: "Need you", value: (counts.needs_owner ?? 0) + pending.length },
            { label: "Leads", value: leads.length },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border border-border/60 bg-card/50 p-3">
              <p className="font-mono text-2xl font-bold text-foreground">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>

        <Tabs value={tab} onValueChange={setTab} className="min-w-0 flex-1">
          <TabsList className="w-full justify-start overflow-x-auto">
            <TabsTrigger className="flex-none px-3" value="log">Decision log</TabsTrigger>
            <TabsTrigger className="flex-none px-3" value="orders">
              Orders{pending.length > 0 && <span className="ml-1 rounded-full bg-purple-500 px-1.5 text-[10px] text-white">{pending.length}</span>}
            </TabsTrigger>
            <TabsTrigger className="flex-none px-3" value="inbox">
              Hand-offs{waitingOwner && <span className="ml-1 h-2 w-2 rounded-full bg-amber-400" />}
            </TabsTrigger>
            <TabsTrigger className="flex-none px-3" value="leads">Leads</TabsTrigger>
            <TabsTrigger className="flex-none px-3" value="summary">Daily summary</TabsTrigger>
          </TabsList>

          <TabsContent value="log" className="mt-3">
            <div className="max-h-[360px] space-y-2 overflow-y-auto pr-1">
              {log.length === 0 && (
                <p className="rounded-2xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
                  Send a message in the chat. Each reply shows up here with what the assistant understood and what it decided.
                </p>
              )}
              {log.map((e) => (
                <div key={e.id} className="rounded-2xl border border-border/60 bg-card/50 p-3 text-sm">
                  <div className="mb-1 flex flex-wrap items-center gap-2">
                    <span className={cn("rounded-full border px-2 py-0.5 text-[11px] font-bold", KIND_STYLE[e.kind].className)}>
                      {KIND_STYLE[e.kind].label}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      {e.at} · intent: {e.intent} · confidence {Math.round(e.confidence * 100)}% · {e.engine}
                    </span>
                  </div>
                  {e.customerText !== "—" && <p className="text-xs text-muted-foreground">Customer: “{e.customerText}”</p>}
                  <p className="text-foreground">{e.summary}</p>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="orders" className="mt-3">
            <div className="max-h-[360px] space-y-3 overflow-y-auto pr-1">
              {orders.length === 0 && (
                <p className="rounded-2xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
                  No pickup orders yet. Try “2 Pepsi and a bag of chips” in the chat. Nothing is confirmed to the customer until you approve it.
                </p>
              )}
              {orders.map((o) => (
                <div key={o.id} className="rounded-2xl border border-border/60 bg-card/50 p-4 text-sm">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <p className="font-mono font-bold text-foreground">
                      {o.id} · {o.customerName}
                    </p>
                    <span className="text-xs text-muted-foreground">Pickup ~{o.pickupAt}</span>
                  </div>
                  <ul className="mb-2 text-muted-foreground">
                    {o.lines.map((l) => (
                      <li key={l.itemId}>
                        {l.qty} × {l.name} — ${(l.qty * l.price).toFixed(2)}
                      </li>
                    ))}
                  </ul>
                  <p className="mb-3 font-semibold text-foreground">Total ${o.total.toFixed(2)} · pay in store</p>
                  {o.status === "pending_owner" ? (
                    <div className="flex gap-2">
                      <Button size="sm" className="rounded-full" onClick={() => decideOrder(o, true)}>
                        <CheckCircle2 /> Approve
                      </Button>
                      <Button size="sm" variant="outline" className="rounded-full" onClick={() => decideOrder(o, false)}>
                        <XCircle /> Decline
                      </Button>
                    </div>
                  ) : (
                    <p className={cn("text-xs font-bold", o.status === "approved" ? "text-emerald-300" : "text-red-300")}>
                      {o.status === "approved" ? "Approved, customer notified" : "Declined, customer notified"}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="inbox" className="mt-3">
            {waitingOwner ? (
              <div className="rounded-2xl border border-amber-400/40 bg-amber-400/5 p-4">
                <p className="mb-3 flex items-center gap-2 text-sm text-foreground">
                  <Hand className="h-4 w-4 text-amber-300" />
                  The assistant stopped and handed this chat to you. Reply as the owner:
                </p>
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    sendOwnerReply()
                  }}
                  className="flex gap-2"
                >
                  <input
                    value={ownerReply}
                    onChange={(e) => setOwnerReply(e.target.value)}
                    placeholder="e.g. Hi, this is the owner. Yes, we can do that!"
                    aria-label="Owner reply"
                    className="h-9 flex-1 rounded-md border border-input bg-transparent px-3 text-sm text-foreground outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                  />
                  <Button type="submit" size="sm" className="rounded-full" disabled={!ownerReply.trim()}>
                    <UserRound /> Send
                  </Button>
                </form>
              </div>
            ) : (
              <p className="rounded-2xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
                Nothing waiting. Ask for “the owner”, or ask something the store data can't answer, and the chat lands here instead of getting a guessed answer.
              </p>
            )}
          </TabsContent>

          <TabsContent value="leads" className="mt-3">
            {leads.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
                No leads yet. Ask about Sprite (out of stock), then send a phone number to get a restock alert.
              </p>
            ) : (
              <div className="space-y-2">
                {leads.map((l) => (
                  <div key={l.createdAt + l.contact} className="rounded-2xl border border-border/60 bg-card/50 p-3 text-sm">
                    <p className="font-mono font-semibold text-foreground">{l.contact}</p>
                    <p className="text-muted-foreground">{l.note}</p>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="summary" className="mt-3">
            <div className="rounded-2xl border border-border/60 bg-card/50 p-4 font-mono text-sm leading-relaxed text-foreground">
              <p className="mb-2 flex items-center gap-2 font-sans text-xs uppercase tracking-widest text-muted-foreground">
                <ClipboardList className="h-4 w-4" /> Sent to the owner every night at closing
              </p>
              <p>{DEMO_STORE.name} · today</p>
              <p>• {customerTurns} customer messages, {counts.auto_reply ?? 0} answered by the assistant</p>
              <p>• {orders.length} pickup orders ({orders.filter((o) => o.status === "approved").length} approved, ${approvedTotal.toFixed(2)})</p>
              <p>• {counts.needs_owner ?? 0} hand-offs to you</p>
              <p>• {counts.blocked_policy ?? 0} restricted-product questions declined</p>
              <p>• {leads.length} new leads</p>
              <p>• Out of stock and asked for: {outOfStockAsked.length ? outOfStockAsked.join(", ") : "none"}</p>
            </div>
          </TabsContent>
        </Tabs>

        <div className="mt-5 flex flex-wrap gap-2 border-t border-border/60 pt-4">
          <span className="mr-1 flex items-center gap-1 text-xs text-muted-foreground">
            <Bot className="h-3.5 w-3.5" /> Try:
          </span>
          {STARTERS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => send(s)}
              disabled={typing}
              className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground hover:border-primary hover:text-foreground disabled:opacity-50"
            >
              {s === "Do you sell vapes?" && <ShieldAlert className="mr-1 inline h-3 w-3" />}
              {s}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
