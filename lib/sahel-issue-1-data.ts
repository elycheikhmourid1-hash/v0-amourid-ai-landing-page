export type CountryCode = "MRT" | "SEN" | "MLI" | "GIN" | "CIV"

export interface IntelItem {
  id: string
  countryCode: CountryCode
  country: string
  date: string
  sector: "Mining" | "Energy" | "Ports & Construction" | "Agri-Food & Macro" | "Regulation"
  headline: string
  summary: string
  whyItMatters: string
  sourceName: string
  sourceUrl: string
}

export const ISSUE_META = {
  number: 1,
  weekOf: "Week of January 4, 2027",
  publishedDate: "January 2027 (Coverage: December 2026)",
  title: "Sahel Intelligence — Issue #1",
  subtitle: "Five-Country Private-Sector Market & Supply-Chain Briefing",
  countries: ["Mauritania", "Senegal", "Mali", "Guinea", "Côte d'Ivoire"] as const,
}

export const ISSUE_ITEMS: IntelItem[] = [
  // ================= MAURITANIA =================
  {
    id: "mrt-port",
    countryCode: "MRT",
    country: "Mauritania",
    date: "Dec 17, 2026",
    sector: "Ports & Construction",
    headline: "Mauritania signs €260.9M EPC+F contract for Nouadhibou deep-water port",
    summary:
      "Fisheries and Port Infrastructure Minister Aïssata Lam signed a €260.9M EPC+F infrastructure contract with Belgian firms BESIX and Jan De Nul covering a 650-metre main quay (up to 16m depth), turning basin, 21-hectare reclaimed platform, and access utilities. A separate ~$365M 20-year superstructure concession remains under review.",
    whyItMatters:
      "Opens multi-year subcontracting and material supply opportunities (dredging support, concrete/steel, electrical, port handling, cold-chain equipment) with European EPC contractors and future terminal operators.",
    sourceName: "Frontline Africa (19 Dec 2026)",
    sourceUrl: "https://frontlineafrica.tv/mauritania-260-9m-nouadhibou-deep-water-port-contract/",
  },
  {
    id: "mrt-snim",
    countryCode: "MRT",
    country: "Mauritania",
    date: "Dec 17, 2026",
    sector: "Mining",
    headline: "SNIM passes 15.5 Mt pace and targets 30 Mt/yr iron ore by 2031",
    summary:
      "Mines Minister Dey Ould Zein stated in Nouadhibou that SNIM output is passing 15.5 Mt (up from its ~14.7 Mt record in 2025) and targets 30 Mt/yr by 2031, highlighting Fderick (2 Mt capacity, nearing start-up), El Aouj (11 Mt, 92% SNIM), and $275M in EIB/AfDB rail-rehabilitation loans.",
    whyItMatters:
      "Sustained capex along the Zouérate–Nouadhibou rail corridor creates recurring demand for rolling-stock spares, track maintenance, heavy earthmoving equipment, industrial power, and camp services.",
    sourceName: "Mauritania Daily News / Essada (17 Dec 2026); Agence Ecofin",
    sourceUrl: "https://mdcom.me/news/snim-30-million-tonnes-2031-target-2026-12.html",
  },
  {
    id: "mrt-macro-gas",
    countryCode: "MRT",
    country: "Mauritania",
    date: "Dec 11–22, 2026",
    sector: "Energy",
    headline: "World Bank approves $40M reform package as 2026 growth hits 4.6%; GTA hits 27 cargoes",
    summary:
      "On Dec 22, the World Bank approved a $40M IDA package with 2026 GDP growth rebounding to 4.6% on LNG exports (bp-operated GTA lifted 27 gross LNG cargoes in 9M 2026; Phase 2 still had no FID as of Dec 1). Meanwhile, Guelb Moghrein copper is shifting toward gold recovery and Zeus Resources reported initial chalcopyrite drilling at Diaguili (Dec 11).",
    whyItMatters:
      "Foreign suppliers should anchor near-term sales on producing assets (GTA Phase 1 O&M, Tasiast gold, SNIM) rather than unsanctioned Phase 2 capex, while preparing for Law No. 2024-045 local-content reporting.",
    sourceName: "World Bank (22 Dec 2026); Afrikactus (11 Dec 2026); LSCM",
    sourceUrl: "https://www.worldbank.org/en/news/press-release/2026/12/22/world-bank-supports-mauritania-s-reforms-to-expand-jobs-and-economic-opportunities",
  },

  // ================= SENEGAL =================
  {
    id: "sen-hydrocarbons",
    countryCode: "SEN",
    country: "Senegal",
    date: "Dec 28, 2026",
    sector: "Energy",
    headline: "Hydrocarbon exports reach 1,850.6B FCFA in 10M 2026 (33.4% of goods exports)",
    summary:
      "Senegal's ANSD customs data show 1,612.4B FCFA in crude exports (+17.2% YoY) and 238.2B FCFA in LNG exports (up from 79.8B FCFA) in the first 10 months of 2026. Yet refined petroleum imports still reached 179.3B FCFA in October alone, highlighting domestic refining and distribution gaps.",
    whyItMatters:
      "Strong foreign-exchange inflows support industrial import capacity, while persistent domestic fuel-import dependence sustains demand for storage, bunkering, LPG/fuel logistics, and midstream engineering.",
    sourceName: "Le Dakarois / ANSD (28 Dec 2026)",
    sourceUrl: "https://ledakarois.sn/article/petrole-et-gaz-en-2026-1-850-milliards-fcfa-exportes-mais-des-retombees-interieures-encore-a-construire",
  },
  {
    id: "sen-ndayane",
    countryCode: "SEN",
    country: "Senegal",
    date: "Dec 17, 2026",
    sector: "Ports & Construction",
    headline: "DP World confirms Port of Ndayane container terminal Phase 1 by September 2028",
    summary:
      "During a Dec 17 press visit 50 km south of Dakar, DP World Dakar confirmed Phase 1 of the Ndayane deep-water container terminal will be commissioned no later than September 2028, noting major marine works are already underway.",
    whyItMatters:
      "Sets a concrete 2027–2028 procurement window for port IT/telecom, container-handling equipment, cold-chain warehousing, and road/logistics park contractors serving the Dakar–Ndayane corridor.",
    sourceName: "Agence de Presse Sénégalaise / allAfrica (17 Dec 2026)",
    sourceUrl: "https://fr.allafrica.com/stories/202612180378.html",
  },
  {
    id: "sen-sangomar",
    countryCode: "SEN",
    country: "Senegal",
    date: "Dec 3–4, 2026",
    sector: "Energy",
    headline: "Senegal and Woodside sign Joint Statement advancing Sangomar Phase 2",
    summary:
      "Signed at MSGBC Oil, Gas & Power in Dakar with state oil company PETROSEN, the Joint Statement opens the technical and commercial path toward Sangomar Phase 2 offshore expansion. Separately, Senegalese press reported energy subsidies climbed to 790.3B FCFA in 2026.",
    whyItMatters:
      "Signals continued offshore services spending in Dakar (subsea inspection, marine logistics, aviation charters) while subsidy pressure accelerates private gas-to-power and industrial solar adoption.",
    sourceName: "The Armchair Trader (4 Dec 2026); Senego",
    sourceUrl: "https://www.thearmchairtrader.com/asia-stock-market-news/woodside-energys-senegal-oil-project-passes-key-test/",
  },

  // ================= MALI =================
  {
    id: "mli-fekola",
    countryCode: "MLI",
    country: "Mali",
    date: "Dec 31, 2026",
    sector: "Regulation",
    headline: "Mali state and local stake reaches up to 35% in B2Gold Fekola Regional",
    summary:
      "Under Mali's 2023 Mining Code applied to B2Gold's Menankoto permit (Fekola Regional, granted Aug 2026), Mali takes 10% initially, may acquire up to 20% more, and requires 5% for a local Malian stakeholder — totalling 35%, compared with 20% under the 2012 code at the existing Fekola mine.",
    whyItMatters:
      "Higher state/local equity and strict local-content enforcement mean foreign mining suppliers must structure compliant local partnerships and verify counterparty payment security before extending credit.",
    sourceName: "FurtherAfrica (31 Dec 2026)",
    sourceUrl: "https://furtherafrica.com/2026/12/31/mali-mining-stake-hits-35-in-b2gold-fekola-deal/",
  },
  {
    id: "mli-goulamina",
    countryCode: "MLI",
    country: "Mali",
    date: "Dec 21–22, 2026",
    sector: "Mining",
    headline: "Goulamina lithium export ramp cements Mali's second industrial mineral pillar",
    summary:
      "Operated by Lithium du Mali SA (Ganfeng Lithium 65%, Government of Mali 35%), Goulamina has been in production since Dec 2024 with Phase 1 nameplate capacity of 506,000 tonnes/year of spodumene concentrate and active exports since June 2025.",
    whyItMatters:
      "Creates sustained demand for bulk-haulage trucking to Abidjan/Dakar ports, mine-site power generation, reagents, and heavy-fleet maintenance from Chinese and international tier-1 contractors.",
    sourceName: "Bamada.net (21 Dec 2026); Korhogo Minerals (22 Dec 2026)",
    sourceUrl: "https://bamada.net/mines-la-revolution-en-marche",
  },
  {
    id: "mli-barrick",
    countryCode: "MLI",
    country: "Mali",
    date: "Dec 2026",
    sector: "Mining",
    headline: "Barrick reaches union agreement at Loulo-Gounkoto, averting strikes",
    summary:
      "Barrick Mining reached a labour settlement with Malian unions in December 2026 to avert strike action at the Loulo-Gounkoto gold complex, maintaining operational continuity amid tighter fiscal oversight across Mali's gold sector.",
    whyItMatters:
      "Stabilizes near-term consumables, explosives, fuel, and maintenance procurement at one of West Africa's largest gold complexes, though suppliers should maintain conservative working-capital terms.",
    sourceName: "PrimeXBT (Dec 2026)",
    sourceUrl: "https://primexbt.com/news/barrick-mining-reaches-deal-with-mali-unions-averting-strikes-at-loulo-gounkoto",
  },

  // ================= GUINEA =================
  {
    id: "gin-simandou-22mt",
    countryCode: "GIN",
    country: "Guinea",
    date: "Dec 26, 2026",
    sector: "Mining",
    headline: "Simandou shipments pass 22 Mt in 2026, making Guinea world's #3 iron ore exporter",
    summary:
      "Accelerating seaborne exports from Simandou surpassed 22 million tonnes in 2026 over the 650-km Trans-Guinean heavy-haul railway and Morébaya deep-water port, lifting Guinea behind only Australia and Brazil.",
    whyItMatters:
      "A massive operational supply chain is now transitioning from construction into permanent multi-decade operations: rail spares, port tugs/marine services, telemetry/telecom, fuel, and camp catering.",
    sourceName: "Great Mining (Dec 2026)",
    sourceUrl: "https://www.greatmining.com/mining-news/guinea-climbs-to-worlds-third-largest-iron-ore-exporter-as-simandou-shipments-surpass-22-million-tonnes/",
  },
  {
    id: "gin-growth",
    countryCode: "GIN",
    country: "Guinea",
    date: "Dec 31, 2026",
    sector: "Agri-Food & Macro",
    headline: "Simandou lifts 9M 2026 GDP growth to 9.4% while power and water lag",
    summary:
      "Provisional government figures report 9.4% economic growth in the first nine months of 2026 (5.8% excluding metal ore extraction), while electricity, water, and local manufacturing lagged mining expansion.",
    whyItMatters:
      "Severe non-mining infrastructure deficits mean private industrial buyers must self-supply power, water treatment, and cold storage — a direct opening for modular power, solar-hybrid, and water-tech vendors.",
    sourceName: "Africa Briefing (31 Dec 2026)",
    sourceUrl: "https://africabriefing.com/simandou-drives-guineas-9-4-growth/",
  },
  {
    id: "gin-europe-cargo",
    countryCode: "GIN",
    country: "Guinea",
    date: "Dec 1, 2026",
    sector: "Ports & Construction",
    headline: "First Simandou iron ore cargo sails to Europe (79,081 t to Dunkirk)",
    summary:
      "Bulk carrier Tower Point departed Morébaya Port with 79,081 tonnes of Simandou Fines shipped by SimFer (Rio Tinto / Chinalco) bound for Dunkirk, France — Simandou's first commercial cargo outside China.",
    whyItMatters:
      "Diversified Atlantic export flows expand maritime agency, inspection, bunkering, and European-standard HSE compliance demand at Morébaya and Conakry.",
    sourceName: "World Ports Organization / Kpler (1 Dec 2026)",
    sourceUrl: "https://www.worldports.org/milestone-first-simandou-ore-cargo-shipped-to-europe/",
  },

  // ================= CÔTE D'IVOIRE =================
  {
    id: "civ-oil-2030",
    countryCode: "CIV",
    country: "Côte d'Ivoire",
    date: "Dec 31, 2026",
    sector: "Energy",
    headline: "President Ouattara targets >200,000 bpd oil by 2030 and deeper gold processing",
    summary:
      "In his Dec 31, 2026 address, President Alassane Ouattara set a national crude target above 200,000 bpd by 2030 (from under 100,000 bpd today) and pledged greater domestic processing of gold, whose output multiplied tenfold between 2011 and 2025.",
    whyItMatters:
      "Signals multi-year private capex in offshore oilfield services, Abidjan shore-base logistics, and domestic gold-refining/processing equipment.",
    sourceName: "Agence Ivoirienne de Presse (31 Dec 2026)",
    sourceUrl: "https://www.aip.ci/cote-divoire-aip-le-gouvernement-ambitionne-de-porter-la-production-petroliere-a-plus-de-200-000-barils-par-jour-en-2030-alassane-ouattara/",
  },
  {
    id: "civ-baleine",
    countryCode: "CIV",
    country: "Côte d'Ivoire",
    date: "Dec 27–30, 2026",
    sector: "Energy",
    headline: "Baleine Phase 3 ($4B FID) anchors offshore ramp toward 150,000 bpd",
    summary:
      "Following Eni, PETROCI, and Vitol's $4B May 2026 FID on Baleine Phase 3 (with Saipem's €800M subsea award and SOCAR acquiring a 10% stake), Phase 3 aims to lift oil from 60,000 to 150,000 bpd and gas from 80M to 200M cf/d for domestic power.",
    whyItMatters:
      "Abidjan is becoming West Africa's busiest offshore engineering base; private suppliers of subsea support, FPSO maintenance, marine catering, and gas-fired industrial equipment face active tier-1 procurement.",
    sourceName: "Ivoire CEO (30 Dec 2026); World Ports Organization; Businessfront",
    sourceUrl: "https://ivoireceo.com/cote-divoire-cinq-faits-economiques-marquants-2026/",
  },
  {
    id: "civ-cocoa",
    countryCode: "CIV",
    country: "Côte d'Ivoire",
    date: "Dec 30, 2026",
    sector: "Agri-Food & Macro",
    headline: "Cocoa farmgate price cut 57.1% (2,800 → 1,200 FCFA/kg) accelerates diversification",
    summary:
      "After the global cocoa correction, Côte d'Ivoire held the guaranteed farmgate price at 1,200 FCFA/kg for the 2026–2027 main crop (down 57.1% from late-2025's 2,800 FCFA/kg), squeezing rural purchasing power even as the IMF projects ~6% overall GDP growth.",
    whyItMatters:
      "Agri-food exporters and consumer-goods distributors should anticipate softer rural demand in early 2027 while B2B spending rotates toward energy, construction, and urban Abidjan industrial projects.",
    sourceName: "Ivoire CEO (30 Dec 2026)",
    sourceUrl: "https://ivoireceo.com/cote-divoire-cinq-faits-economiques-marquants-2026/",
  },
]

export const REGIONAL_OUTLOOK = [
  {
    title: "Port & Rail Megaprojects Shift Into Procurement",
    body: "Nouadhibou's €260.9M deep-water port contract, DP World's Sept 2028 Ndayane timeline, SNIM's $275M rail upgrade, and Simandou's 650-km corridor are all active simultaneously — creating West Africa's deepest private subcontracting wave in a decade.",
  },
  {
    title: "Local-Content Enforcement Is Now Operational, Not Theoretical",
    body: "Mauritania's Law No. 2024-045 reporting portal and Mali's 35% state/local mining stake model mean foreign suppliers entering in 2027 need vetted local commercial partners from day one.",
  },
  {
    title: "Power & Logistics Gaps Drive Private Self-Supply",
    body: "Guinea's 9.4% growth alongside lagging power/water and Senegal's 790.3B FCFA energy-subsidy load push private mines, ports, and factories toward captive modular power, solar-hybrid, and dedicated cold-chain assets.",
  },
]
