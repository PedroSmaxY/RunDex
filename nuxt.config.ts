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
  modules: ['@nuxtjs/i18n', '@vercel/analytics'],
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
      title: 'RunDex',
      bodyAttrs: {
        class: 'rd-canvas text-[var(--rd-ink)] antialiased',
      },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'theme-color', content: '#131B2C' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'RunDex' },
        { property: 'og:image', content: `${siteBaseUrl}/og-image.png` },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        {
          property: 'og:image:alt',
          content: 'RunDex | Pokémon Campaign Team Planner',
        },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:image', content: `${siteBaseUrl}/og-image.png` },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico', sizes: '32x32' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600;700&family=Outfit:wght@600;700;800&display=swap',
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
