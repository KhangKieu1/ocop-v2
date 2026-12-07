import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { en } from '@payloadcms/translations/languages/en';
import { vi } from '@payloadcms/translations/languages/vi';
import { buildConfig } from 'payload';
import sharp from 'sharp';
import { collections } from './collections';
import { Users } from './collections/Users';
import { customEndpoints } from './endpoints';
import { globals } from './globals';
import { ocopJobTasks } from './jobs/purgeSubmissions';
import { ocopLexicalEditor } from './lib/lexical';
import { migrations } from './migrations';

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

if (typeof process.loadEnvFile === 'function') {
  try {
    process.loadEnvFile(path.resolve(dirname, '../.env'));
  } catch {
    // Ignore when .env file does not exist (e.g. CI or Docker env vars)
  }
}

const siteUrl = process.env.SITE_URL || 'http://localhost:3000';
const enableProdMigrations = process.env.RUN_PROD_MIGRATIONS === 'true';

export default buildConfig({
  admin: {
    user: Users.slug,
    theme: 'light',
    meta: {
      titleSuffix: ' — OCOP CMS',
    },
    components: {
      graphics: {
        Logo: '@/components/admin/OcopBrandLogo#OcopAdminLogo',
        Icon: '@/components/admin/OcopBrandLogo#OcopAdminIcon',
      },
      beforeNavLinks: ['@/components/admin/OcopNavBrand#OcopNavBrand'],
      beforeDashboard: ['@/components/admin/OcopDashboardBanner#OcopDashboardBanner'],
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  i18n: {
    supportedLanguages: { vi, en },
    fallbackLanguage: 'vi',
  },
  localization: {
    locales: [
      {
        label: 'Tiếng Việt',
        code: 'vi',
      },
      {
        label: 'English',
        code: 'en',
      },
    ],
    defaultLocale: 'vi',
    fallback: true,
  },
  editor: ocopLexicalEditor,
  collections,
  globals,
  endpoints: customEndpoints,
  db: postgresAdapter({
    pool: {
      connectionString:
        process.env.DATABASE_URI || 'postgresql://postgres:postgres@localhost:5432/ocop',
    },
    push: process.env.DB_PUSH !== 'false' && !enableProdMigrations,
    ...(enableProdMigrations ? { prodMigrations: migrations } : {}),
  }),
  jobs: {
    tasks: ocopJobTasks,
    autoRun: [
      {
        cron: '* * * * *',
        queue: 'default',
        limit: 20,
      },
    ],
  },
  upload: {
    limits: {
      fileSize: 20 * 1024 * 1024, // 20 MB
    },
  },
  csrf: siteUrl.includes('localhost') ? [] : [siteUrl],
  cors: siteUrl.includes('localhost') ? '*' : [siteUrl],
  graphQL: {
    disable: true,
  },
  secret:
    process.env.PAYLOAD_SECRET ||
    'ocop-vietnam-cms-default-dev-secret-key-minimum-32-chars',
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
});
