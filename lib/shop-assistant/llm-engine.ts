// How a real LLM plugs into the AICore Shop Assistant. NOT used by the demo.
//
// The demo runs `ruleBasedEngine` in the browser. For production:
//   1. Add a server route (e.g. app/api/shop-assistant/route.ts) that receives
//      the WhatsApp webhook or this EngineInput, calls the model with the store
//      profile as context, and returns an EngineTurn as JSON.
//   2. The model may only pick one of the Intent values and fill the reply;
//      prices and stock always come from the StoreProfile, never from the model.
//   3. Wrap it with `withGuardrails` so restricted products and "talk to a
//      person" are decided by code first, and fall back to the rule engine on
//      any error or low confidence.

import {
  ruleBasedEngine,
  withGuardrails,
  type AssistantEngine,
  type EngineInput,
  type EngineTurn,
} from "./engine"

export type LlmEngineOptions = {
  /** Server route that holds the API key. Never call a model provider from the browser. */
  endpoint: string
  /** Below this confidence the turn is handed to the rule engine. */
  minConfidence?: number
  timeoutMs?: number
}

export function createLlmEngine({ endpoint, minConfidence = 0.6, timeoutMs = 8000 }: LlmEngineOptions): AssistantEngine {
  const llm: AssistantEngine = {
    name: "LLM engine",
    async respond(input: EngineInput): Promise<EngineTurn> {
      const controller = new AbortController()
      const timer = setTimeout(() => controller.abort(), timeoutMs)
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: input.message, state: input.state, now: input.now.toISOString() }),
          signal: controller.signal,
        })
        if (!res.ok) throw new Error(`LLM route ${res.status}`)
        const turn = (await res.json()) as EngineTurn
        if (turn.confidence < minConfidence) return ruleBasedEngine.respond(input)
        return turn
      } catch {
        return ruleBasedEngine.respond(input)
      } finally {
        clearTimeout(timer)
      }
    },
  }
  return withGuardrails(llm)
}
