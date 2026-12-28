import { defineConfig, loadEnv } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { seo } from './plugins/seo.js';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  // En Netlify, URL es siempre la del sitio principal (también en deploy previews)
  const siteUrl = env.SITE_URL || env.URL || '';
  return {
    plugins: [tailwindcss(), seo(siteUrl)],
  };
});
