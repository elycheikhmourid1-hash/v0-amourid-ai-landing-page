export type AuditEntry = {
  index: number
  at: string
  kind: "robotics" | "mission" | "inspection" | "guide"
  action: string
  decision: "proposed" | "approved" | "rejected" | "logged"
  detail: string
  prevHash: string
  hash: string
}

const KEY = "aicore-audit-chain"
const GENESIS = "0".repeat(64)

function canonical(entry: Omit<AuditEntry, "hash">) {
  return JSON.stringify({
    index: entry.index,
    at: entry.at,
    kind: entry.kind,
    action: entry.action,
    decision: entry.decision,
    detail: entry.detail,
    prevHash: entry.prevHash,
  })
}

export async function sha256(text: string) {
  const bytes = new TextEncoder().encode(text)
  const digest = await crypto.subtle.digest("SHA-256", bytes)
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("")
}

export function readChain(): AuditEntry[] {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as AuditEntry[]) : []
  } catch {
    return []
  }
}

function writeChain(chain: AuditEntry[]) {
  localStorage.setItem(KEY, JSON.stringify(chain))
  window.dispatchEvent(new Event("aicore-audit"))
}

export async function appendAudit(input: {
  kind: AuditEntry["kind"]
  action: string
  decision: AuditEntry["decision"]
  detail: string
}) {
  const chain = readChain()
  const prevHash = chain.at(-1)?.hash ?? GENESIS
  const draft = {
    index: chain.length,
    at: new Date().toISOString(),
    kind: input.kind,
    action: input.action.slice(0, 180),
    decision: input.decision,
    detail: input.detail.slice(0, 280),
    prevHash,
  }
  const hash = await sha256(canonical(draft))
  const entry = { ...draft, hash }
  writeChain([...chain, entry])
  return entry
}

export async function verifyChain(chain = readChain()) {
  let prev = GENESIS
  for (const entry of chain) {
    if (entry.prevHash !== prev) {
      return { ok: false as const, brokenAt: entry.index, reason: "Previous hash does not match." }
    }
    const expected = await sha256(
      canonical({
        index: entry.index,
        at: entry.at,
        kind: entry.kind,
        action: entry.action,
        decision: entry.decision,
        detail: entry.detail,
        prevHash: entry.prevHash,
      }),
    )
    if (expected !== entry.hash) {
      return { ok: false as const, brokenAt: entry.index, reason: "Entry hash does not match its contents." }
    }
    prev = entry.hash
  }
  return { ok: true as const, brokenAt: null, reason: "Chain intact" }
}

export function downloadChain() {
  const blob = new Blob([JSON.stringify(readChain(), null, 2)], { type: "application/json" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = "aicore-audit-chain.json"
  link.click()
  URL.revokeObjectURL(url)
}
