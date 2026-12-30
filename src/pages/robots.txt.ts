import type { APIRoute } from 'astro';

// Todo se puede rastrear, también para buscadores con IA. Lo que no debe salir en resultados lleva noindex en la página:
// si se bloqueara aquí, el buscador no podría leer esa indicación.
export const GET: APIRoute = ({ site }) => {
  const raiz = new URL(import.meta.env.BASE_URL.replace(/\/?$/, '/'), site).href;
  return new Response(`User-agent: *
Allow: /

Sitemap: ${raiz}sitemap-index.xml
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
