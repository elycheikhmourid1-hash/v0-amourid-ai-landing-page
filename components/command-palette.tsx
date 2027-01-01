"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Command } from "cmdk"

const pages = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/robotics", label: "Robotics" },
  { href: "/institutions", label: "Institutions" },
  { href: "/mission", label: "Build your mission" },
  { href: "/inspect", label: "Inspection" },
  { href: "/sahel-intelligence", label: "Sahel Intel" },
  { href: "/mauritania-briefs", label: "Mauritania briefs" },
  { href: "/pricing", label: "Pricing" },
  { href: "/founder", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/products", label: "Products" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
]

export function CommandPalette({ open, onOpenChange, placeholder }: { open: boolean; onOpenChange: (open: boolean) => void; placeholder: string }) {
  const router = useRouter()

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        onOpenChange(!open)
      }
      if (event.key === "Escape") onOpenChange(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, onOpenChange])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[70] bg-black/60 p-4" onClick={() => onOpenChange(false)}>
      <Command
        className="mx-auto mt-24 max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-background shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <Command.Input placeholder={placeholder} className="h-12 w-full border-b border-white/10 bg-transparent px-4 text-sm outline-none" />
        <Command.List className="max-h-72 overflow-auto p-2">
          <Command.Empty className="px-3 py-4 text-sm text-muted-foreground">No page matches.</Command.Empty>
          {pages.map((page) => (
            <Command.Item
              key={page.href}
              value={page.label}
              className="cursor-pointer rounded-xl px-3 py-2 text-sm aria-selected:bg-white/10"
              onSelect={() => {
                onOpenChange(false)
                router.push(page.href)
              }}
            >
              {page.label}
            </Command.Item>
          ))}
        </Command.List>
      </Command>
    </div>
  )
}
