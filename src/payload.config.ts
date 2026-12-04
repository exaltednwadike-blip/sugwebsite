import { postgresAdapter } from '@payloadcms/db-postgres'
import { resendAdapter } from '@payloadcms/email-resend'
import { s3Storage } from '@payloadcms/storage-s3'
import sharp from 'sharp'
import path from 'path'
import { buildConfig, PayloadRequest } from 'payload'
import { withMenuRules, withMenuRulesGlobals } from './access/adminMenu'
import { fileURLToPath } from 'url'

import { Categories } from './collections/Categories'
import { EmergencyContacts } from './collections/EmergencyContacts'
import { Events } from './collections/Events'
import { ExcoMembers } from './collections/ExcoMembers'
import { Appointees } from './collections/Appointees'
import { ExcoContactMessages } from './collections/ExcoContactMessages'
import { Media } from './collections/Media'
import { Memos } from './collections/Memos'
import { Pages } from './collections/Pages'
import { Posts } from './collections/Posts'
import { Resources } from './collections/Resources'
import { WelfareTickets } from './collections/WelfareTickets'
import { WelfareTicketMessages } from './collections/WelfareTicketMessages'
import { LostFoundClaims } from './collections/LostFoundClaims'
import { LostFoundItems } from './collections/LostFoundItems'
import { Users } from './collections/Users'
import { Footer } from './Footer/config'
import { Header } from './Header/config'
import { SiteSettings } from './globals/SiteSettings'
import { plugins } from './plugins'
import { defaultLexical } from '@/fields/defaultLexical'
import { getServerSideURL } from './utilities/getURL'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

// Sender for admin emails (e.g. password reset). Uses the same NOTIFY_FROM as the alerts,
// written as "Name <address>".
const notifyFrom = process.env.NOTIFY_FROM || 'SUG Website <onboarding@resend.dev>'
const fromMatch = notifyFrom.match(/^\s*(.*?)\s*<([^>]+)>\s*$/)
const fromName = fromMatch?.[1] || 'SUG Website'
const fromAddress = fromMatch?.[2] || notifyFrom.trim()

export default buildConfig({
  admin: {
    components: {
      // The `BeforeLogin` component renders a message that you see while logging into your admin panel.
      // Feel free to delete this at any time. Simply remove the line below.
      graphics: {
        Icon: '@/components/admin/SugIcon#SugIcon',
        Logo: '@/components/admin/SugLogo#SugLogo',
      },
      beforeLogin: ['@/components/admin/SugBeforeLogin#SugBeforeLogin'],
      // The `BeforeDashboard` component renders the 'welcome' block that you see after logging into your admin panel.
      // Feel free to delete this at any time. Simply remove the line below.
      beforeDashboard: ['@/components/admin/SugDashboard#SugDashboard'],
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: '- SUG Admin',
    },
    theme: 'light',
    user: Users.slug,
    livePreview: {
      breakpoints: [
        {
          label: 'Mobile',
          name: 'mobile',
          width: 375,
          height: 667,
        },
        {
          label: 'Tablet',
          name: 'tablet',
          width: 768,
          height: 1024,
        },
        {
          label: 'Desktop',
          name: 'desktop',
          width: 1440,
          height: 900,
        },
      ],
    },
  },
  // This config helps us configure global or default features that the other editors can inherit
  editor: defaultLexical,
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  collections: withMenuRules([
    Pages,
    Posts,
    Media,
    Categories,
    Resources,
    EmergencyContacts,
    Events,
    ExcoMembers, Appointees,
    ExcoContactMessages,
    Memos,
    WelfareTickets,
    WelfareTicketMessages,
    LostFoundItems,
    LostFoundClaims,
    Users,
  ]),
  cors: [getServerSideURL()].filter(Boolean),
  globals: withMenuRulesGlobals([Header, Footer, SiteSettings]),
  plugins: [
    ...plugins,
    s3Storage({
      collections: { media: true },
      bucket: process.env.S3_BUCKET || '',
      config: {
        forcePathStyle: true,
        credentials: {
          accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
          secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
        },
        region: process.env.S3_REGION,
        endpoint: process.env.S3_ENDPOINT,
      },
    }),
  ],
  secret: process.env.PAYLOAD_SECRET,
  ...(process.env.RESEND_API_KEY
    ? {
        email: resendAdapter({
          apiKey: process.env.RESEND_API_KEY,
          defaultFromAddress: fromAddress,
          defaultFromName: fromName,
        }),
      }
    : {}),
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  jobs: {
    access: {
      run: ({ req }: { req: PayloadRequest }): boolean => {
        // Allow logged in users to execute this endpoint (default)
        if (req.user) return true

        const secret = process.env.CRON_SECRET
        if (!secret) return false

        // If there is no logged in user, then check
        // for the Vercel Cron secret to be present as an
        // Authorization header:
        const authHeader = req.headers.get('authorization')
        return authHeader === `Bearer ${secret}`
      },
    },
    tasks: [],
  },
})
