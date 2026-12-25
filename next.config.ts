import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: 'standalone',
  // La compilation se fait sur le VPS de production : on économise la mémoire. Le typage est
  // vérifié avant de pousser (npx tsc --noEmit).
  typescript: { ignoreBuildErrors: true },
  experimental: {
    webpackMemoryOptimizations: true,
    serverActions: {
      // 1 Mo par défaut : trop peu pour un CV PDF. 5 Mo max côté formulaire (MAX_RESUME_SIZE_MB)
      // + marge pour les en-têtes multipart et les autres champs.
      bodySizeLimit: '6mb',
    },
  },
  images: {
    // Visuels du hero de la page d'accueil (photos libres de droits Unsplash)
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
    ],
  },
}

export default withPayload(nextConfig)
