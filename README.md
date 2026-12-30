# Foody · un menú en línea que se adapta a cada negocio

**[Ver en vivo](https://foody-cr.netlify.app/)**

Un solo sitio con varias versiones para mostrarle a cada cliente la que le sirve. Cambia la marca, los colores, la letra, las fotos y el menú; el diseño y las animaciones son los mismos.

| Dirección | Qué muestra |
| --- | --- |
| `/` | Selector de negocios y comparación de paquetes |
| `/pagina-web/cafeterias/` y otras cinco | Qué incluye el servicio para ese rubro, con preguntas frecuentes |
| `/donas/` `/pizzeria/` `/soda/` `/cafeteria/` `/hamburguesas/` `/marisqueria/` | Un negocio de muestra por rubro (marcas ficticias) |

## Paquetes

La barra de arriba cambia de negocio y de paquete en vivo.

- **Básica:** menú, fichas y botón de WhatsApp.
- **Pedidos:** suma carrito y pedido con fecha.
- **Completa:** suma combos, recomendador y armador (queque, pizza, casado, café, hamburguesa o ceviche).

## Enlace para un cliente

El botón **Copiar enlace para el cliente** arma una dirección como `/pizzeria/?paquete=pedidos&cliente=1`: abre solo ese negocio, con ese paquete y sin la barra. Para recuperar la barra en el mismo navegador, abrí la portada (`/`).

## Sumar un negocio

1. Copiá `src/negocios/pizzeria.ts` con otro nombre y cambiá los datos.
2. Poné las fotos en `public/img/` (`nombre-480.webp` y `nombre-900.webp`; la del inicio en 160, 700 y 1400).
3. Agregalo a la lista de `src/negocios/index.ts`. Las páginas salen solas.
4. Si es una demo, sumá su texto de servicio en `src/negocios/servicios.ts` y su imagen para compartir en `public/og-<slug>.jpg`.
5. Si necesita otro armador, sumá un dibujo como `src/components/ArmadorCafe.astro` y registralo en `src/pages/[negocio]/armar.astro`.

Con `demo: false` el negocio tiene su dirección, pero no sale en el selector, no muestra la barra y no entra al mapa del sitio. No es privado: quien tenga la dirección lo puede abrir.

## Notas

- Productos, precios y fotos (generadas con IA) son de ejemplo.
- Los pedidos no pasan por ningún servidor: se arma un mensaje y se abre WhatsApp. En las marcas ficticias todo llega al número de ventas (`VENTAS` en `src/negocios/util.ts`), con el rubro y el interés en un sitio similar arriba y la prueba debajo. Un negocio con `demo: false` usa su propio número y sus mensajes.
- En buscadores salen la portada, la entrada de cada demo y `/pagina-web/…`. Los productos inventados, los carritos y los negocios con `demo: false` llevan `noindex`, igual que la copia de GitHub Pages.

```bash
npm install
npm run dev
npm run build
```
