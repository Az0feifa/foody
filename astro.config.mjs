import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// En Netlify el sitio vive en la raíz del dominio; en GitHub Pages, dentro de /foody.
const enNetlify = process.env.NETLIFY === 'true';

export default defineConfig({
  build: { assets: 'assets' },
  site: enNetlify ? process.env.URL : 'https://az0feifa.github.io',
  base: enNetlify ? '/' : '/foody',
  trailingSlash: 'always',
  integrations: [
    // Las propuestas para negocios reales no se listan.
    sitemap({ filter: (p) => !p.includes('/spongy/') }),
  ],
  vite: { plugins: [tailwindcss()] },
});
