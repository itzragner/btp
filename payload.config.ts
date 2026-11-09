import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig, type SharpDependency } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Users } from './src/collections/Users'
import { Media } from './src/collections/Media'
import { Realisations } from './src/collections/Realisations'
import { Partners } from './src/collections/Partners'
import { Pages } from './src/collections/Pages'
import { Leads } from './src/collections/Leads'
import { Products } from './src/collections/Products'
import { Orders } from './src/collections/Orders'
import { JobOffers } from './src/collections/JobOffers'
import { CompanyRequests } from './src/collections/CompanyRequests'
import { JobApplications } from './src/collections/JobApplications'
import { ChatbotMessages } from './src/collections/ChatbotMessages'
import { SiteSettings } from './src/globals/SiteSettings'
import { ChatbotContent } from './src/globals/ChatbotContent'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: '- GIC BTP',
      // Remplace le favicon Payload par celui du site (fichiers générés dans src/app/).
      icons: [
        { rel: 'icon', type: 'image/x-icon', url: '/favicon.ico' },
        { rel: 'apple-touch-icon', type: 'image/png', sizes: '180x180', url: '/apple-icon.png' },
      ],
    },
    components: {
      graphics: {
        Logo: '/src/components/admin/Logo#Logo',
        Icon: '/src/components/admin/Icon#Icon',
      },
      beforeDashboard: ['/src/components/admin/DashboardNotifications#DashboardNotifications'],
      actions: [
        '/src/components/admin/DashboardButton#DashboardButton',
        '/src/components/admin/NotificationBell#NotificationBell',
      ],
      afterNavLinks: [
        '/src/components/admin/FavoritesNavLink#FavoritesNavLink',
        '/src/components/admin/SidebarLogo#SidebarLogo',
      ],
      views: {
        favorites: {
          Component: '/src/components/admin/FavoritesView#FavoritesView',
          path: '/favoris',
        },
      },
    },
  },
  collections: [Users, Media, Realisations, Partners, Pages, Leads, Products, Orders, JobOffers, CompanyRequests, JobApplications, ChatbotMessages],
  globals: [SiteSettings, ChatbotContent],
  editor: lexicalEditor({}),
  secret: process.env.PAYLOAD_SECRET || 'developement_only_secret_key',
  // Cast nécessaire : les types de sharp exposent plusieurs surcharges plus larges que le
  // type SharpDependency de Payload, mais l'appel est fonctionnellement compatible.
  sharp: sharp as unknown as SharpDependency,
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || '',
    },
  }),
  typescript: {
    outputFile: path.resolve(dirname, 'src/payload-types.ts'),
  },
  // S3 storage adapter config option (commented out as requested for Phase 1)
  /*
  plugins: [
    s3Storage({
      collections: {
        media: true,
      },
      bucket: process.env.S3_BUCKET || '',
      config: {
        credentials: {
          accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
          secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
        },
        region: process.env.S3_REGION,
        endpoint: process.env.S3_ENDPOINT,
        forcePathStyle: true,
      },
    }),
  ],
  */
})
