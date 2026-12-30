import type { APIRoute } from 'astro';
import { demos } from '../negocios';

export const GET: APIRoute = ({ site }) => {
  const raiz = new URL(import.meta.env.BASE_URL.replace(/\/?$/, '/'), site).href;
  return new Response(`# Foody (sitios de muestra)

> Menús en línea de muestra para negocios de comida. Las marcas son ficticias y los productos, precios y fotos son de ejemplo.

${demos.map((n) => `- [${n.rubro}](${raiz}${n.slug}/): ${n.tagline}`).join('\n')}
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
