import type { Negocio, Product } from './tipos';
export const RAIZ = import.meta.env.BASE_URL.replace(/\/$/, '');
const LARGE = ['mesa', 'manos', 'pz-portada', 'sd-portada', 'cf-portada', 'bg-portada', 'mr-portada'];
/** Solo el sitio publicado sale en buscadores; la copia de GitHub Pages no, para no competir consigo misma. */
export const robots = (indexar: boolean, sitio?: URL) => (indexar && !sitio?.host.endsWith('github.io') ? 'index, follow, max-image-preview:large, max-snippet:-1' : 'noindex, follow');
export const photo = (id: string, w = 900) => `${RAIZ}/img/${id}-${w <= 480 ? 480 : w > 900 && LARGE.includes(id) ? 1600 : 900}.webp`;
export const srcset = (id: string) => [480, 900, ...(LARGE.includes(id) ? [1600] : [])].map((w) => `${photo(id, w)} ${w}w`).join(', ');
export const fmt = (n: number) => '₡' + new Intl.NumberFormat('es-CR', { maximumFractionDigits: 0 }).format(n).replace(/\u00a0/g, ' ');
export const minPrice = (x: Product) => Math.min(...x.options.map((s) => s.price));
export const qvData = (x: Product) => JSON.stringify({ slug: x.slug, name: x.name, kind: x.kind, taste: x.taste, desc: x.description, layers: x.layers, options: x.options, img: x.img });
// Las marcas ficticias promocionan el servicio: todo su WhatsApp llega a este número.
export const VENTAS = '50672987020';
export const ventasLink = (text = 'Hola, vi las demos de Foody y me interesa un sitio web similar para mi negocio.') => `https://wa.me/${VENTAS}?text=${encodeURIComponent(text)}`;
export const interes = (n: Negocio) => `Hola, vi la demo de ${n.rubro.toLowerCase()} y me interesa un sitio web similar para mi negocio.`;
/** En las demos, `text` va debajo del mensaje de interés, como prueba. En un negocio real es el mensaje. */
export const waLink = (n: Negocio, text?: string) => (n.demo
  ? ventasLink(text ? `${interes(n)}\n\nMi prueba en la demo:\n${text}` : interes(n))
  : `https://wa.me/${n.phone}?text=${encodeURIComponent(text ?? `Hola ${n.name}, vi su menú en línea y quiero hacer un pedido.`)}`);
export const tres = (id: string, a: number, b: number, c: number, l: string[]) => [a, b, c].map((price, i) => ({ id: `${id}${i + 1}`, label: l[i], price }));
/** Foto principal con transparencia. En celular alcanza la de 1000. */
export const heroSrcset = (img: string) => [700, 1000, 1400].map((w) => `${RAIZ}/img/${img}-${w}.webp ${w}w`).join(', ');
