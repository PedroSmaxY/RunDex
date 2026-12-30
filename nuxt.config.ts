import tailwindcss from '@tailwindcss/vite';
import { GAME_VERSIONS } from './src/data/versions';

const curatedGameRoutes = GAME_VERSIONS.filter((v) => v.curated).map((v) => `/jogo/${v.id}`);

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  srcDir: 'src/',
  devtools: { enabled: true },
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
        lang: 'pt-BR',
        class: 'dark',
      },
      bodyAttrs: {
        class: 'bg-slate-50 text-slate-900 dark:bg-[#0b0f19] dark:text-slate-100 antialiased',
      },
      meta: [
        { name: 'theme-color', content: '#0b0f19' },
        {
          name: 'description',
          content:
            'Planeje seu time ideal de Pokémon para a campanha, versão por versão — com rotas exatas, Level Caps, cobertura de tipos, HMs e times prontos.',
        },
      ],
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
      routes: ['/', ...curatedGameRoutes],
    },
  },
  routeRules: {
    '/': { prerender: true },
    '/jogo/**': { prerender: true },
  },
});
