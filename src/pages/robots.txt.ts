import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const raiz = new URL(import.meta.env.BASE_URL.replace(/\/?$/, '/'), site).href;
  return new Response(`# Muestra: cada página lleva noindex para no competir con los canales oficiales del negocio.
User-agent: *
Allow: /
Sitemap: ${raiz}sitemap-index.xml
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
