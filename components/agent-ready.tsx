"use client"

import { useEffect, useState } from "react"
import { STRIPE } from "@/lib/offers"

type ToolHost = {
  registerTool: (tool: unknown, options?: unknown) => Promise<unknown> | unknown
  waitForToolsUntil?: (promise: Promise<unknown>) => void
}

function host(): ToolHost | null {
  const doc = document as Document & { modelContext?: ToolHost }
  const nav = navigator as Navigator & { modelContext?: ToolHost }
  return doc.modelContext ?? nav.modelContext ?? null
}

const pricing = {
  digest: { price: "Free", href: "/sahel-intelligence" },
  snapshot: { price: "$500", href: STRIPE.briefSnapshot },
  standard: { price: "$1,500", href: STRIPE.briefStandard },
  premium: { price: "$2,500", href: STRIPE.briefPremium },
  team: { price: "$299/mo", href: STRIPE.sahelTeam },
  enterprise: { price: "$1,500/mo", href: STRIPE.sahelEnterprise },
  assistant: { price: "$190 setup", href: STRIPE.assistant },
}

export function AgentReady() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const modelContext = host()
    if (!modelContext?.registerTool) return
    const controller = new AbortController()
    const registration = (async () => {
      const tools = [
        {
          name: "get_services",
          description: "List AICore Digital desks. Read only.",
          inputSchema: { type: "object", properties: {} },
          annotations: { readOnlyHint: true },
          execute: async () => ({
            institutions: "/institutions",
            robotics: "/robotics",
            sahel: "/sahel-intelligence",
            briefs: "/mauritania-briefs",
            mission: "/mission",
            inspect: "/inspect",
          }),
        },
        {
          name: "get_pricing",
          description: "Return listed prices and Stripe links. A person must open Checkout. This tool cannot pay.",
          inputSchema: { type: "object", properties: {} },
          annotations: { readOnlyHint: true },
          execute: async () => pricing,
        },
        {
          name: "build_mission",
          description: "Prepare an illustrative mission draft. Does not purchase anything.",
          inputSchema: {
            type: "object",
            properties: {
              org: { type: "string" },
              problem: { type: "string" },
              language: { type: "string", enum: ["en", "fr", "ar"] },
            },
            required: ["org", "problem"],
          },
          execute: async ({ org, problem, language }: { org: string; problem: string; language?: string }) => {
            const response = await fetch("/api/mission", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ organization: org, problem, locale: language ?? "en" }),
            })
            return response.json()
          },
        },
        {
          name: "request_briefing",
          description: "Prepare a briefing request. The tool does not send it. A person must confirm on the contact page.",
          inputSchema: {
            type: "object",
            properties: {
              name: { type: "string" },
              email: { type: "string" },
              org: { type: "string" },
              message: { type: "string" },
            },
            required: ["name", "email", "message"],
          },
          annotations: { consequentialHint: true },
          execute: async (input: { name: string; email: string; org?: string; message: string }) => ({
            prepared: true,
            submitted: false,
            confirmAt: "/contact",
            draft: input,
            note: "A person must confirm before this request is stored.",
          }),
        },
        {
          name: "subscribe_sahel_digest",
          description: "Prepare a free digest signup. The tool does not subscribe anyone. A person must confirm on the Sahel page.",
          inputSchema: {
            type: "object",
            properties: { email: { type: "string" } },
            required: ["email"],
          },
          execute: async ({ email }: { email: string }) => ({
            prepared: true,
            submitted: false,
            confirmAt: "/sahel-intelligence",
            email,
            note: "A person must confirm the digest form. Payment is not part of this tool.",
          }),
        },
      ]
      await Promise.all(tools.map((tool) => modelContext.registerTool(tool, { signal: controller.signal })))
      setReady(true)
    })()
    modelContext.waitForToolsUntil?.(registration)
    return () => controller.abort()
  }, [])

  if (!ready) return null
  return (
    <p className="site-shell pt-3 text-xs text-cyan-100" data-agent-ready="true">
      Agent-ready
    </p>
  )
}
