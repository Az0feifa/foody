import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const raiz = new URL(import.meta.env.BASE_URL.replace(/\/?$/, '/'), site).href;
  return new Response(`# Spongy (sitio de muestra)

> Propuesta de menú en línea para Spongy: donas, berlinas y queques por encargo en Coopevigua 2, Guápiles, Limón, Costa Rica. Pedidos por WhatsApp al +506 8577-5234. Los productos, sabores, precios y fotos son de ejemplo.

- [Menú](${raiz}menu/)
- [Combos por temporada](${raiz}temporadas/)
- [Queque a tu gusto](${raiz}queques/)
- [Cómo encargar](${raiz}como-encargar/)
- [Contacto](${raiz}contacto/)
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
