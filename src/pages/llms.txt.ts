import type { APIRoute } from 'astro';
import { generales, servicios, TELEFONO } from '../negocios/servicios';

export const GET: APIRoute = ({ site }) => {
  const raiz = new URL(import.meta.env.BASE_URL.replace(/\/?$/, '/'), site).href;
  return new Response(`# Foody

> ${generales[0].a}

Contacto: WhatsApp ${TELEFONO}. Las marcas de las demos son ficticias y sus productos, precios y fotos son de ejemplo: no son restaurantes reales.

## Paquetes

- Básica: portada, menú con buscador, ficha de cada producto y botón de WhatsApp.
- Pedidos: suma carrito y pedido con nombre, fecha y nota.
- Completa: suma combos o especiales, recomendador de tres preguntas y armador a la medida.

## Servicio por rubro

${servicios.map((s) => `- [Página web para ${s.para}](${raiz}pagina-web/${s.ruta}/): ${s.respuesta}`).join('\n')}

## Demos

${servicios.map((s) => `- [${s.demoTitle}](${raiz}${s.n.slug}/): ${s.demoDescription}`).join('\n')}

## Preguntas frecuentes

${generales.slice(1).map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
