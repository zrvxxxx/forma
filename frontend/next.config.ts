import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactCompiler: true,

  sassOptions: {
    additionalData: `
      @use "@/shared/styles/_mixins.scss" as m;
      @use "@/shared/styles/_variables.scss" as v;
      @use "@/shared/styles/_breakpoints.scss" as bp;
    `,
  },

  async rewrites() {
    return [
      {
        source: '/api/v1/:path*',
        destination: `${process.env.API_URL}/api/v1/:path*`,
      },
    ]
  },
}

export default nextConfig
