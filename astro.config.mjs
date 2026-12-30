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
    // Solo lo que debe salir en buscadores: portada, entrada de cada demo y páginas por rubro.
    sitemap({ filter: (p) => !p.includes('/spongy/') && (p.includes('/pagina-web/') || new URL(p).pathname.replace(enNetlify ? '' : '/foody', '').split('/').filter(Boolean).length < 2) }),
  ],
  vite: { plugins: [tailwindcss()] },
});
