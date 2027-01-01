import { NextResponse } from "next/server"
import { SAHEL_ISSUE_1_PDF_BASE64 } from "@/lib/sahel-issue-1-pdf"

export async function GET() {
  const bytes = Buffer.from(SAHEL_ISSUE_1_PDF_BASE64, "base64")
  return new NextResponse(bytes, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'inline; filename="Sahel_Intelligence_Issue_01_Jan_4_2027.pdf"',
      "Cache-Control": "public, max-age=86400",
    },
  })
}
