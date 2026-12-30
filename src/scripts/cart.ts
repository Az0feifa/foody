// Pedido de la muestra: vive en localStorage; solo sale de aquí cuando la persona abre WhatsApp.
export interface CartItem { id: string; slug: string; name: string; kind: string; opt: string; optLabel: string; price: number; qty: number; img: string }
// Cada negocio guarda su propio pedido.
const key = () => `pedido:${document.body.dataset.negocio}`;
const MAX = 20;

export const fmt = (n: number) => '₡' + new Intl.NumberFormat('es-CR', { maximumFractionDigits: 0 }).format(n).replace(/\u00a0/g, ' ');
export const thumb = (id: string, w = 480) => `${document.body.dataset.raiz || ''}/img/${id}-${w <= 480 ? 480 : 900}.webp`;
export const getCart = (): CartItem[] => { try { return JSON.parse(localStorage.getItem(key()) || '[]'); } catch { return []; } };
const save = (c: CartItem[]) => { localStorage.setItem(key(), JSON.stringify(c)); document.dispatchEvent(new CustomEvent('cart:change')); };
export const subtotal = (c = getCart()) => c.reduce((s, i) => s + i.price * i.qty, 0);
export const count = (c = getCart()) => c.reduce((s, i) => s + i.qty, 0);
export const clearCart = () => save([]);

export function addItem(item: Omit<CartItem, 'qty' | 'id'>, qty = 1) {
  const c = getCart();
  const id = `${item.slug}-${item.opt}`;
  const found = c.find((i) => i.id === id);
  if (found) found.qty = Math.min(found.qty + qty, MAX); else c.push({ ...item, id, qty });
  save(c);
}
export function setQty(id: string, qty: number) {
  save(getCart().map((i) => (i.id === id ? { ...i, qty: Math.max(0, Math.min(qty, MAX)) } : i)).filter((i) => i.qty > 0));
}

// En las demos el mensaje empieza con el interés en el sitio y debajo va la prueba.
export const waUrl = (text: string) => {
  const { wa = '', interes } = document.body.dataset;
  return `https://wa.me/${wa}?text=${encodeURIComponent(interes ? `${interes}\n\nMi prueba en la demo:\n${text}` : text)}`;
};

const esc = (s: string) => s.replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]!));

export function itemRow(i: CartItem, base: string) {
  return `<li class="flex gap-4 py-5">
    <a href="${base}/producto/${i.slug}/" class="block h-24 w-20 shrink-0 overflow-hidden rounded-2xl bg-algodon"><img src="${thumb(i.img)}" alt="" class="h-full w-full object-cover" loading="lazy"></a>
    <div class="flex flex-1 flex-col text-sm">
      <div class="flex justify-between gap-3">
        <a href="${base}/producto/${i.slug}/" class="font-display text-lg leading-tight">${esc(i.name)}</a>
        <p class="shrink-0 whitespace-nowrap font-semibold">${fmt(i.price * i.qty)}</p>
      </div>
      <p class="mt-1 text-[13px] text-malta">${esc(i.optLabel)}</p>
      <div class="mt-auto flex items-center gap-4 pt-2">
        <div class="flex items-center rounded-full border border-nube bg-white">
          <button type="button" class="h-9 w-9" data-qty="${i.id}" data-delta="-1" aria-label="Quitar uno">−</button>
          <span class="w-5 text-center" aria-label="Cantidad">${i.qty}</span>
          <button type="button" class="h-9 w-9" data-qty="${i.id}" data-delta="1" aria-label="Agregar uno">+</button>
        </div>
        <button type="button" class="text-[13px] text-malta underline underline-offset-4 hover:text-cacao" data-remove="${i.id}">Quitar</button>
      </div>
    </div>
  </li>`;
}
