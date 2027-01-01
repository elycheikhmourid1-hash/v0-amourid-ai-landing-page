import Image from "next/image"
import { siteImages, type SiteImageKey } from "@/lib/site-images"

export function SceneImage({
  name,
  className = "",
  priority = false,
  sizes = "(max-width: 768px) 100vw, 720px",
}: {
  name: SiteImageKey
  className?: string
  priority?: boolean
  sizes?: string
}) {
  const image = siteImages[name]
  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes={sizes}
      priority={priority}
      placeholder="blur"
      blurDataURL={image.blur}
      className={`h-full w-full object-cover brightness-110 contrast-105 ${className}`}
    />
  )
}
