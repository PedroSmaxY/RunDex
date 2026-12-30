import tailwindcss from '@tailwindcss/vite';
import { GAME_VERSIONS } from './src/data/versions';

const env = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process
  ?.env;
const vercelHost = env?.VERCEL_PROJECT_PRODUCTION_URL || env?.VERCEL_URL;
const siteBaseUrl =
  env?.NUXT_PUBLIC_I18N_BASE_URL || (vercelHost ? `https://${vercelHost}` : 'http://localhost:3000');

const curatedGameIds = GAME_VERSIONS.filter((v) => v.curated).map((v) => v.id);
const curatedPrerenderRoutes = [
  '/',
  '/en',
  ...curatedGameIds.map((id) => `/game/${id}`),
  ...curatedGameIds.map((id) => `/en/game/${id}`),
];

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  srcDir: 'src/',
  devtools: { enabled: true },
  modules: ['@nuxtjs/i18n'],
  i18n: {
    baseUrl: siteBaseUrl,
    defaultLocale: 'pt-BR',
    strategy: 'prefix_except_default',
    restructureDir: 'src/i18n',
    langDir: 'locales',
    locales: [
      { code: 'pt-BR', language: 'pt-BR', name: 'Português', file: 'pt-BR.ts' },
      { code: 'en', language: 'en-US', name: 'English', file: 'en.ts' },
    ],
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'pokeroute_locale',
      redirectOn: 'root',
    },
  },
  typescript: {
    tsConfig: {
      compilerOptions: {
        noUncheckedIndexedAccess: false,
      },
    },
  },
  css: ['~/index.css'],
  vite: {
    plugins: [tailwindcss()],
  },
  app: {
    head: {
      title: 'PokéRoute Planner',
      htmlAttrs: {
        class: 'dark',
      },
      bodyAttrs: {
        class: 'bg-slate-50 text-slate-900 dark:bg-[#0b0f19] dark:text-slate-100 antialiased',
      },
      meta: [{ name: 'theme-color', content: '#0b0f19' }],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap',
        },
      ],
    },
  },
  nitro: {
    prerender: {
      routes: curatedPrerenderRoutes,
    },
  },
  routeRules: {
    '/': { prerender: true },
    '/en': { prerender: true },
    '/game/**': { prerender: true },
    '/en/game/**': { prerender: true },
  },
});
