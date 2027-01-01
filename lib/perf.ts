export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

export function isLowEndDevice(): boolean {
  if (typeof window === "undefined") return false
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
  const memory = nav.deviceMemory ?? 8
  const saveData = Boolean(nav.connection?.saveData)
  return saveData || memory <= 2
}

export function canUseHeavyMotion(): boolean {
  return !prefersReducedMotion() && !isLowEndDevice()
}
