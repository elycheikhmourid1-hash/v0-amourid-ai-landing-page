import { STRIPE } from "@/lib/offers"

export type ScenarioId = "port" | "mining" | "senegal" | "telecom"

export type IllustrativeScenario = {
  id: ScenarioId
  track: "sahel" | "institutions"
  label: "Illustrative scenario"
  company: string
  org: string
  problem: string
  facts: string[]
  offerTitle: string
  offerLinks: Array<{ label: string; href: string }>
  inspection: {
    mode: "spec" | "checklist"
    title: string
    finding: string
    items: string[]
  }
}

export const SCENARIOS: IllustrativeScenario[] = [
  {
    id: "port",
    track: "sahel",
    label: "Illustrative scenario",
    company: "Harborline Equipment (fictional)",
    org: "Harborline Equipment, a fictional European port-equipment supplier",
    problem: "We supply quay equipment and want to understand the Nouadhibou deep-water port opportunity before we bid as a private supplier.",
    facts: [
      "Nouadhibou port EPC+F contract, €260.9M. Source: Frontline Africa, Dec 19, 2026.",
    ],
    offerTitle: "Standard brief $1,500, plus Sahel Team $299/mo",
    offerLinks: [
      { label: "Standard brief — $1,500", href: STRIPE.briefStandard },
      { label: "Sahel Team — $299/mo", href: STRIPE.sahelTeam },
    ],
    inspection: {
      mode: "spec",
      title: "Sample equipment spec sheet",
      finding: "The sample sheet lists a coastal quay cabinet and does not state a salt-air or tropicalization rating.",
      items: ["Missing salt-air or tropicalization rating on the sample spec sheet"],
    },
  },
  {
    id: "mining",
    track: "sahel",
    label: "Illustrative scenario",
    company: "Anatolia Consumables (fictional)",
    org: "Anatolia Consumables, a fictional Turkish mining-consumables supplier",
    problem: "We sell mining consumables and need a private-sector read on Mali ownership rules and Simandou shipment scale.",
    facts: [
      "Mali Fekola state and local stake up to 35%. Source: FurtherAfrica, Dec 31, 2026.",
      "Simandou shipments above 22 Mt. Source: Great Mining, Dec 2026.",
    ],
    offerTitle: "Sahel Enterprise $1,500/mo",
    offerLinks: [{ label: "Sahel Enterprise — $1,500/mo", href: STRIPE.sahelEnterprise }],
    inspection: {
      mode: "checklist",
      title: "Proposed compliance checklist",
      finding: "Illustrative checklist only. Approve or reject each item. This is not legal advice.",
      items: [
        "Local-partner requirement noted for the Mali file",
        "Credit-terms warning before extending supplier credit",
      ],
    },
  },
  {
    id: "senegal",
    track: "sahel",
    label: "Illustrative scenario",
    company: "Gulf Reach Services (fictional)",
    org: "Gulf Reach Services, a fictional Gulf energy-services firm",
    problem: "We provide offshore support services and want a private-sector view of Senegal before we spend on a local setup.",
    facts: [
      "Senegal and Woodside signed a Joint Statement advancing Sangomar Phase 2. Source: The Armchair Trader, Dec 4, 2026.",
      "Issue #1 notes continued offshore services spending in Dakar, including subsea inspection, marine logistics, and aviation charters.",
    ],
    offerTitle: "Premium brief $2,500, or Sahel Team $299/mo",
    offerLinks: [
      { label: "Premium brief — $2,500", href: STRIPE.briefPremium },
      { label: "Sahel Team — $299/mo", href: STRIPE.sahelTeam },
    ],
    inspection: {
      mode: "spec",
      title: "Sample offshore equipment sheet",
      finding: "Sample sheet only. A person still decides whether the listed marine rating is enough for the intended use.",
      items: ["Confirm the sample sheet states the marine rating before any field use"],
    },
  },
  {
    id: "telecom",
    track: "institutions",
    label: "Illustrative scenario",
    company: "Northline Telecom (fictional)",
    org: "Northline Telecom, a fictional operator desk",
    problem: "We need fraud alerts on call records, with a person approving every hold. This is an institutions demo, not a Sahel research offer.",
    facts: ["RASD is a private demo on request. No public link."],
    offerTitle: "Private demo on request",
    offerLinks: [],
    inspection: {
      mode: "checklist",
      title: "Sample fraud-alert review",
      finding: "Illustrative telecom alert. A named operator approves or rejects the hold.",
      items: ["Hold the flagged prepaid range until a person reviews it"],
    },
  },
]

export function scenarioById(id: string | null) {
  return SCENARIOS.find((item) => item.id === id) ?? null
}
