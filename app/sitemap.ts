import type { MetadataRoute } from "next"

const base = "https://aicoredigital.com"

const routes: Array<{
  path: string
  priority: number
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]
}> = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/briefings", priority: 0.9, changeFrequency: "monthly" },
  { path: "/sahel-intelligence", priority: 0.95, changeFrequency: "weekly" },
  { path: "/sahel-intelligence/issue-1", priority: 0.85, changeFrequency: "monthly" },
  { path: "/mauritania-briefs", priority: 0.9, changeFrequency: "monthly" },
  { path: "/services", priority: 0.8, changeFrequency: "monthly" },
  { path: "/products", priority: 0.8, changeFrequency: "monthly" },
  { path: "/pricing", priority: 0.85, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
  { path: "/founder", priority: 0.7, changeFrequency: "monthly" },
  { path: "/desk", priority: 0.7, changeFrequency: "monthly" },
  { path: "/marketing", priority: 0.6, changeFrequency: "monthly" },
  { path: "/robotics", priority: 0.85, changeFrequency: "monthly" },
  { path: "/institutions", priority: 0.8, changeFrequency: "monthly" },
  { path: "/mission", priority: 0.75, changeFrequency: "monthly" },
  { path: "/inspect", priority: 0.7, changeFrequency: "monthly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => {
    const url = route.path === "/" ? base : `${base}${route.path}`
    return {
      url,
      lastModified: new Date(),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: {
        languages: {
          en: `${url}?lang=en`,
          fr: `${url}?lang=fr`,
          ar: `${url}?lang=ar`,
        },
      },
    }
  })
}
