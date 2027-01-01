"use client"

import { useEffect } from "react"

type ToolHost = {
  registerTool: (tool: unknown, options?: unknown) => Promise<unknown> | unknown
  waitForToolsUntil?: (promise: Promise<unknown>) => void
}

function host(): ToolHost | null {
  const doc = document as Document & { modelContext?: ToolHost }
  return doc.modelContext ?? null
}

export function AgentReady() {
  useEffect(() => {
    const modelContext = host()
    if (!modelContext?.registerTool) return
    const controller = new AbortController()
    const registration = (async () => {
      const tools = [
        {
          name: "list_services",
          description: "List public services. Read only.",
          inputSchema: { type: "object", properties: {} },
          annotations: { readOnlyHint: true },
          execute: async () => ({
            assistant: "/pricing",
            robotics: "/robotics",
            sahel: "/sahel-intelligence",
            institutions: "/institutions",
          }),
        },
        {
          name: "get_product_details",
          description: "Return public details for one product id.",
          inputSchema: { type: "object", properties: { id: { type: "string" } }, required: ["id"] },
          annotations: { readOnlyHint: true },
          execute: async ({ id }: { id: string }) => ({ id, note: "Public product information only." }),
        },
        {
          name: "suggest_product",
          description: "Suggest a public product from a short need. Does not purchase.",
          inputSchema: { type: "object", properties: { need: { type: "string" } }, required: ["need"] },
          annotations: { readOnlyHint: true },
          execute: async ({ need }: { need: string }) => ({
            suggestion: /robot/i.test(need) ? "robotics" : /sahel|brief/i.test(need) ? "sahel" : "assistant",
          }),
        },
        {
          name: "prepare_chatbot_preview",
          description: "Prepare a chatbot preview link. Does not open checkout.",
          inputSchema: { type: "object", properties: { site: { type: "string" }, language: { type: "string" } } },
          execute: async ({ site, language }: { site?: string; language?: string }) => ({
            prepared: true,
            href: `https://chatbot-preview.apps.grok.bot/?site=${encodeURIComponent(site ?? "")}&lang=${language ?? "en"}`,
            note: "Nothing is sent until you confirm.",
          }),
        },
        {
          name: "prepare_briefing_request",
          description: "Prefill a briefing request. Does not submit it.",
          inputSchema: {
            type: "object",
            properties: { name: { type: "string" }, email: { type: "string" }, message: { type: "string" } },
          },
          execute: async (input: { name?: string; email?: string; message?: string }) => ({
            prepared: true,
            submitted: false,
            draft: input,
            confirmAt: "/contact",
            note: "Nothing is sent until you confirm.",
          }),
        },
      ]
      await Promise.all(tools.map((tool) => modelContext.registerTool(tool, { signal: controller.signal })))
    })()
    modelContext.waitForToolsUntil?.(registration)
    return () => controller.abort()
  }, [])

  return null
}
