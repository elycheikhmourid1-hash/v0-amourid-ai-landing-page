import { NextResponse } from "next/server"
import { BRIEFS_PDF_BASE64 } from "@/lib/briefs-data"

export async function GET(
  _req: Request,
  context: { params: Promise<{ filename: string }> }
) {
  const { filename } = await context.params
  const b64 = BRIEFS_PDF_BASE64[filename]
  if (!b64) {
    return NextResponse.json({ error: "Brief not found" }, { status: 404 })
  }

  const bytes = Buffer.from(b64, "base64")
  return new NextResponse(bytes, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${filename}"`,
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  })
}
