/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: "/marketing", destination: "/services", permanent: true },
      { source: "/about", destination: "/founder", permanent: false },
    ]
  },
}

export default nextConfig
