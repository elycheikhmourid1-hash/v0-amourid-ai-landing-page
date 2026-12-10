"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { QuoteForm } from "@/components/quote-form"

export function LeadFormDialog({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto border-border bg-card sm:max-w-lg">
        <DialogTitle className="sr-only">Request a quote</DialogTitle>
        <QuoteForm key={open ? "open" : "closed"} source="lead-form" heading />
      </DialogContent>
    </Dialog>
  )
}
