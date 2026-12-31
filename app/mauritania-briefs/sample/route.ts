import { NextResponse } from "next/server"
import { SAMPLE_BRIEF_PDF_BASE64 } from "@/lib/mauritania-sample-brief"

// Serves the free sample brief PDF. Stored as base64 in lib/, same pattern as app/briefs/[filename]/route.ts.
export async function GET() {
  const bytes = Buffer.from(SAMPLE_BRIEF_PDF_BASE64, "base64")
  return new NextResponse(bytes, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'inline; filename="Mauritania_2027_Offshore_Gas_Mining_Supply_Chain_Sample_Brief.pdf"',
      "Cache-Control": "public, max-age=86400",
    },
  })
}
