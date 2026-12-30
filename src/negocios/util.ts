import type { Negocio, Product } from './tipos';
export const RAIZ = import.meta.env.BASE_URL.replace(/\/$/, '');
const LARGE = ['mesa', 'manos', 'pz-portada', 'sd-portada'];
export const photo = (id: string, w = 900) => `${RAIZ}/img/${id}-${w <= 480 ? 480 : w > 900 && LARGE.includes(id) ? 1600 : 900}.webp`;
export const srcset = (id: string) => [480, 900, ...(LARGE.includes(id) ? [1600] : [])].map((w) => `${photo(id, w)} ${w}w`).join(', ');
export const fmt = (n: number) => '₡' + new Intl.NumberFormat('es-CR', { maximumFractionDigits: 0 }).format(n).replace(/\u00a0/g, ' ');
export const minPrice = (x: Product) => Math.min(...x.options.map((s) => s.price));
export const qvData = (x: Product) => JSON.stringify({ slug: x.slug, name: x.name, kind: x.kind, taste: x.taste, desc: x.description, layers: x.layers, options: x.options, img: x.img });
export const waLink = (n: Negocio, text = `Hola ${n.name}, vi su menú en línea y quiero hacer un pedido.`) =>
  `https://wa.me/${n.phone}?text=${encodeURIComponent(text)}`;
export const tres = (id: string, a: number, b: number, c: number, l: string[]) => [a, b, c].map((price, i) => ({ id: `${id}${i + 1}`, label: l[i], price }));
