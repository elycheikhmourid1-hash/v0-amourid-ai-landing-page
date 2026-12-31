import { NextResponse } from "next/server"
import { MAURITANIA_BRIEFS_ASSETS } from "@/lib/mauritania-briefs-assets"

export async function GET(
  _req: Request,
  context: { params: Promise<{ name: string }> }
) {
  const { name } = await context.params
  const asset = MAURITANIA_BRIEFS_ASSETS[name]
  if (!asset) {
    return NextResponse.json({ error: "Asset not found" }, { status: 404 })
  }
  const bytes = Buffer.from(asset.b64, "base64")
  return new NextResponse(bytes, {
    status: 200,
    headers: {
      "Content-Type": asset.mime,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  })
}
