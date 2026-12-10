# AICore Shop Assistant

WhatsApp assistant for small retail shops. Page: `/shop-assistant`.

## Files

- `store.ts`: sample store profile (catalog, hours, deals, restricted keywords). Fictional "Demo Corner Store".
- `engine.ts`: the `AssistantEngine` contract, the guardrails (`withGuardrails`), and the free rule-based engine the demo uses.
- `llm-engine.ts`: how a real model plugs in later (server route + guardrails + fallback to the rule engine). Not used yet.
- `components/shop-assistant-demo.tsx`: WhatsApp-style chat + owner dashboard (decision log, order approval, hand-offs, leads, daily summary).

## Design rules

1. Prices and stock come only from the store profile, never from a model.
2. Guardrails run before any engine: restricted products (tobacco, vape, alcohol, per Meta's WhatsApp Business Policy) are declined; "talk to a person" always hands off.
3. Unknown questions go to the owner instead of a guessed answer.
4. Pickup orders are only confirmed to the customer after the owner approves.
5. Every turn produces exactly one logged decision.

## Going live (not done in this PR)

- Meta Business account (verified) + WhatsApp Business Platform (Cloud API) app, a phone number, and a permanent access token stored as a Vercel env var.
- A webhook route (e.g. `app/api/whatsapp/route.ts`) that verifies Meta's signature, loads the shop's profile, runs the engine, and replies through the Cloud API.
- A small table per shop (profile, decision log, orders, leads) in the existing Supabase project.
- A nightly job that sends the owner the daily summary.
