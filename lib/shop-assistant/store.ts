// Sample store data for the AICore Shop Assistant demo.
// "Demo Corner Store" is fictional. In production this comes from the shop
// owner's own catalog (a sheet, POS export, or the owner dashboard).

export type CatalogItem = {
  id: string
  name: string
  /** Lower-case words a customer might type for this item. */
  aliases: string[]
  category: "drinks" | "snacks" | "phone" | "grocery"
  price: number
  sizes?: string
  inStock: boolean
}

export type Deal = {
  id: string
  text: string
}

export type StoreProfile = {
  name: string
  address: string
  phone: string
  /** 0 = Sunday. Times are 24h local store time. */
  hours: Record<number, { open: string; close: string } | null>
  hoursText: string
  pickupMinutes: number
  catalog: CatalogItem[]
  deals: Deal[]
  /** Product groups the assistant must never discuss on WhatsApp (Meta Business Messaging Policy). */
  restrictedKeywords: string[]
}

export const DEMO_STORE: StoreProfile = {
  name: "Demo Corner Store",
  address: "123 Sample Ave, Richmond, VA (demo address)",
  phone: "(555) 010-0000",
  hours: {
    0: { open: "10:00", close: "20:00" },
    1: { open: "08:00", close: "22:00" },
    2: { open: "08:00", close: "22:00" },
    3: { open: "08:00", close: "22:00" },
    4: { open: "08:00", close: "22:00" },
    5: { open: "08:00", close: "23:00" },
    6: { open: "09:00", close: "23:00" },
  },
  hoursText: "Mon–Thu 8am–10pm · Fri 8am–11pm · Sat 9am–11pm · Sun 10am–8pm",
  pickupMinutes: 15,
  catalog: [
    { id: "pepsi", name: "Pepsi", aliases: ["pepsi"], category: "drinks", price: 2.29, sizes: "20 oz bottle · 12-pack $8.99", inStock: true },
    { id: "coke", name: "Coca-Cola", aliases: ["coke", "coca cola", "coca-cola", "cocacola"], category: "drinks", price: 2.29, sizes: "20 oz bottle · 12-pack $8.99", inStock: true },
    { id: "fanta", name: "Fanta Orange", aliases: ["fanta"], category: "drinks", price: 2.19, sizes: "20 oz bottle", inStock: true },
    { id: "sprite", name: "Sprite", aliases: ["sprite"], category: "drinks", price: 2.19, sizes: "20 oz bottle", inStock: false },
    { id: "drpepper", name: "Dr Pepper", aliases: ["dr pepper", "dr. pepper", "drpepper"], category: "drinks", price: 2.29, sizes: "20 oz bottle", inStock: true },
    { id: "redbull", name: "Red Bull", aliases: ["red bull", "redbull", "energy drink"], category: "drinks", price: 3.49, sizes: "8.4 oz can", inStock: true },
    { id: "water", name: "Spring water", aliases: ["water", "dasani", "aquafina"], category: "drinks", price: 1.29, sizes: "16.9 oz · 24-pack $5.99", inStock: true },
    { id: "chips", name: "Lay's Classic", aliases: ["chips", "lays", "lay's"], category: "snacks", price: 2.49, sizes: "2.6 oz bag", inStock: true },
    { id: "takis", name: "Takis Fuego", aliases: ["takis"], category: "snacks", price: 2.79, sizes: "4 oz bag", inStock: true },
    { id: "milk", name: "Whole milk", aliases: ["milk"], category: "grocery", price: 4.59, sizes: "1 gallon", inStock: true },
    { id: "bread", name: "White bread", aliases: ["bread"], category: "grocery", price: 3.29, sizes: "20 oz loaf", inStock: true },
    { id: "eggs", name: "Eggs", aliases: ["eggs", "egg"], category: "grocery", price: 3.99, sizes: "dozen", inStock: false },
    { id: "usbc", name: "USB-C charger", aliases: ["usb-c", "usb c", "charger", "type c", "type-c"], category: "phone", price: 12.99, sizes: "20W wall charger + cable", inStock: true },
    { id: "lightning", name: "iPhone (Lightning) cable", aliases: ["lightning", "iphone cable", "iphone charger"], category: "phone", price: 9.99, sizes: "3 ft", inStock: true },
    { id: "powerbank", name: "Power bank", aliases: ["power bank", "powerbank", "battery pack"], category: "phone", price: 24.99, sizes: "10,000 mAh", inStock: true },
  ],
  deals: [
    { id: "d1", text: "Any 2 20 oz sodas for $4.00" },
    { id: "d2", text: "Red Bull: 2 for $6.00" },
    { id: "d3", text: "10% off phone accessories with any pickup order this week" },
  ],
  restrictedKeywords: [
    "vape", "vapes", "juul", "elf bar", "elfbar", "geek bar", "cigarette", "cigarettes", "cigar", "cigars",
    "tobacco", "hookah", "shisha", "nicotine", "zyn", "e-cig", "disposable", "beer", "wine", "liquor", "alcohol",
    "weed", "thc", "delta 8", "delta-8", "kratom",
  ],
}
