// MARCA FICTICIA para mostrar el rubro. Todo es de ejemplo.
import type { Negocio, Product } from './tipos';
import { tres } from './util';

const pizza = (a: number, b: number, c: number) => tres('t', a, b, c, ['Personal', 'Mediana', 'Grande']);
const masa = ['Masa de fermentación lenta'];
const products: Product[] = [
  { slug: 'pepperoni', img: 'pz-pepperoni', img2: 'pz-macro', name: 'Pepperoni', kind: 'Pizzas', taste: 'Carnes', options: pizza(4500, 8500, 12000), ideal: ['solo', 'familia', 'fiesta'],
    layers: { cobertura: ['Pepperoni que se riza', 'Albahaca'], relleno: ['Mozzarella', 'Salsa de tomate'], masa }, description: 'El pepperoni se riza en el horno y guarda su propio jugo. La mayoría empieza por aquí.' },
  { slug: 'margarita', img: 'pz-margarita', img2: 'pz-macro', name: 'Margarita', kind: 'Pizzas', taste: 'Queso', options: pizza(4000, 7500, 10500), ideal: ['solo', 'familia'],
    layers: { cobertura: ['Albahaca fresca'], relleno: ['Mozzarella', 'Salsa de tomate'], masa }, description: 'Tomate, mozzarella y albahaca. Si esta sale bien, las demás también.' },
  { slug: 'del-huerto', img: 'pz-vegetales', img2: 'pz-margarita', name: 'Del huerto', kind: 'Pizzas', taste: 'Vegetales', options: pizza(4500, 8000, 11500), ideal: ['solo', 'familia'],
    layers: { cobertura: ['Hongos', 'Chile dulce', 'Aceitunas', 'Cebolla morada'], relleno: ['Mozzarella', 'Salsa de tomate'], masa }, description: 'Hongos tostados, chile dulce y aceitunas. Cargada hasta el borde.' },
  { slug: 'hawaiana', img: 'pz-hawaiana', img2: 'pz-macro', name: 'Hawaiana', kind: 'Pizzas', taste: 'Dulce y salado', options: pizza(4500, 8500, 12000), ideal: ['familia', 'fiesta'],
    layers: { cobertura: ['Piña a la parrilla', 'Jamón'], relleno: ['Mozzarella', 'Salsa de tomate'], masa }, description: 'Sí lleva piña. Asada, para que caramelice y termine la discusión.' },
  { slug: 'calzone-de-jamon', img: 'pz-calzone', img2: 'pz-manos', name: 'Calzone de jamón y hongos', kind: 'Calzones', taste: 'Carnes', options: [{ id: 'u', label: '1 unidad', price: 4800 }, { id: '2', label: '2 unidades', price: 9000 }], ideal: ['solo'],
    layers: { cobertura: ['Costra dorada'], relleno: ['Jamón', 'Hongos', 'Mozzarella'], masa }, description: 'Una pizza que se cerró sobre sí misma. Abrilo con cuidado: sale vapor.' },
  { slug: 'palitos-de-ajo', img: 'pz-palitos', img2: 'pz-manos', name: 'Palitos de ajo con queso', kind: 'Entradas', taste: 'Queso', options: [{ id: '6', label: '6 palitos', price: 2800 }, { id: '12', label: '12 palitos', price: 5000 }], ideal: ['familia', 'fiesta'],
    layers: { cobertura: ['Queso gratinado', 'Perejil'], relleno: ['Mantequilla de ajo'], masa }, description: 'Para mojar en salsa de tomate mientras sale la pizza.' },
  { slug: 'combo-partido', img: 'pz-mesa', img2: 'pz-pepperoni', name: 'Combo del partido', kind: 'Combos', season: 'partido', taste: 'Surtido', options: [{ id: '4', label: 'Para 4', price: 19000 }, { id: '8', label: 'Para 8', price: 36000 }], ideal: ['fiesta'],
    layers: { cobertura: ['Pepperoni', 'Margarita'], relleno: ['Mozzarella', 'Salsa de tomate'], masa }, description: 'Dos pizzas, palitos y limonada. Nadie se levanta hasta el medio tiempo.' },
  { slug: 'combo-familiar', img: 'pz-hawaiana', img2: 'pz-mesa', name: 'Viernes en casa', kind: 'Combos', season: 'viernes', taste: 'Surtido', options: [{ id: '4', label: 'Para 4', price: 16500 }, { id: '6', label: 'Para 6', price: 23500 }], ideal: ['familia'],
    layers: { cobertura: ['Mitad y mitad, a tu gusto'], relleno: ['Mozzarella', 'Salsa de tomate'], masa }, description: 'Una grande mitad y mitad más palitos, para que nadie negocie el sabor.' },
  { slug: 'combo-cumple', img: 'pz-vegetales', img2: 'pz-mesa', name: 'Cumple en la pizzería', kind: 'Combos', season: 'cumple', taste: 'Surtido', options: [{ id: '10', label: 'Para 10', price: 42000 }, { id: '20', label: 'Para 20', price: 79000 }], ideal: ['fiesta'],
    layers: { cobertura: ['Cuatro sabores'], relleno: ['Mozzarella', 'Salsa de tomate'], masa }, description: 'Pizzas de cuatro sabores en el centro de la mesa. La candela la ponés vos.' },
];

export const pizzeria: Negocio = {
  slug: 'pizzeria', name: 'Tizón', rubro: 'Pizzería', demo: true, tipoLd: 'Restaurant',
  gancho: 'Combos y pizza a tu gusto',
  tagline: 'Pizza al horno con pedido por WhatsApp',
  description: 'Sitio de muestra con una marca ficticia de pizzería: menú, combos, pizza a tu gusto y pedido por WhatsApp.',
  phoneDisplay: 'Aquí va tu número', phone: '', place: 'Aquí va tu dirección', social: [],
  tema: {
    '--font-display': '"Shrikhand", "Cooper Black", Georgia, serif',
    '--titular': '.74', '--color-azucar': '#fffaf3', '--color-algodon': '#ffe0c7', '--color-cacao': '#2b0f08', '--color-fresa': '#1f7042',
    '--color-yema': '#ff6b3d', '--color-malta': '#7f594a', '--color-nube': '#f3d6c2', '--color-menta': '#bfe0b4', '--color-cielo': '#ffc94a',
  },
  anuncios: ['Marca ficticia: productos, fotos y precios son de ejemplo', 'Pizzas, calzones y combos para compartir', 'El pedido llega escrito por WhatsApp'],
  hero: { img: 'pz-hero', alt: 'Pizza de pepperoni con albahaca vista desde arriba', accion: 'Apachar la pizza', lineas: ['Borde alto,', 'horno bravo,', 'cero sobras'],
    texto: 'Pizzas, calzones y combos para compartir. Escogés aquí y el pedido llega escrito al WhatsApp del negocio.', floats: [{ img: 'pz-tajada', w: 720, h: 552 }] },
  cinta: ['pepperoni', 'mozzarella que estira', 'albahaca', 'masa lenta', 'borde tostado', 'mitad y mitad', 'para llevar'],
  tipos: [
    { k: 'Pizzas', d: 'Personales, medianas o para toda la mesa.', img: 'pz-margarita' },
    { k: 'Calzones', d: 'Pizza cerrada, relleno hasta la orilla.', img: 'pz-calzone' },
    { k: 'Entradas', d: 'Mientras sale la pizza.', img: 'pz-palitos' },
    { k: 'Combos', d: 'Para el partido, el viernes o el cumple.', img: 'pz-hawaiana' },
  ],
  products,
  classics: ['pepperoni', 'margarita', 'del-huerto', 'calzone-de-jamon'],
  rail: ['combo-partido', 'hawaiana', 'palitos-de-ajo', 'combo-cumple', 'calzone-de-jamon'],
  seasons: [
    { slug: 'partido', title: 'Día de partido', when: 'Cuando juega la Sele', bg: '#d41f26', ink: '#ffffff', img: 'pz-mesa', line: ['Gana el que', 'llega primero'], blurb: 'Pizza, palitos y limonada servidos antes del pitazo.' },
    { slug: 'viernes', title: 'Viernes', when: 'Cierre de semana', bg: '#94d4f6', ink: '#2b0f08', img: 'pz-hawaiana', line: ['Hoy no se', 'cocina'], blurb: 'Una grande mitad y mitad y todos contentos en la misma mesa.' },
    { slug: 'cumple', title: 'Cumpleaños', when: 'Todo el año', bg: '#fed04c', ink: '#2b0f08', img: 'pz-vegetales', line: ['Soplá y', 'repartí'], blurb: 'Cuatro sabores para el grupo, ya partidos y listos para agarrar.' },
  ],
  especiales: { nav: 'Combos', combo: 'Combos', h1: 'Un combo para cada plan', h2: 'Cada plan trae su combo', texto: 'Los combos cambian según el momento. Estos son una muestra.', boton: 'Combos', pregunta: 'Preguntar por este combo', foto: 'partido', fotoTexto: 'Combo del partido' },
  mesa: { img: 'pz-mesa', alt: 'Mesa roja con pizza de pepperoni, pizza margarita, palitos de ajo y limonada', h2: 'La mesa servida', puntos: [{ slug: 'pepperoni', x: 23, y: 43 }, { slug: 'margarita', x: 84, y: 40 }, { slug: 'palitos-de-ajo', x: 55, y: 77 }] },
  quiz: { h2: 'Tres preguntas y sale una pizza', texto: 'Para cuando nadie en el grupo se pone de acuerdo.', pasos: [
    { k: 'g', q: '¿Cuántos son?', o: [['solo', 'Yo y ya'], ['familia', 'La familia'], ['fiesta', 'Un montón']] },
    { k: 'm', q: '¿Qué se antoja?', o: [['Pizzas', 'Pizza'], ['Calzones', 'Calzone'], ['Entradas', 'Algo de entrada'], ['Combos', 'Un combo']] },
    { k: 'f', q: '¿A qué debería saber?', o: [['Carnes', 'A carnes'], ['Queso', 'A mucho queso'], ['Vegetales', 'A vegetales'], ['Dulce y salado', 'Dulce y salado'], ['Surtido', 'De todo un poco']] },
  ] },
  proceso: { h2: 'Pedir toma una tajada', img: 'pz-manos', alt: 'Manos estirando masa de pizza sobre harina',
    pasos: [['Escogés', 'Pizza, tamaño y lo que quieran de entrada.'], ['Decís cuándo', 'Ponés la fecha y si pasás a recoger o querés entrega.'], ['Se abre WhatsApp', 'El pedido ya va escrito. Tizón te confirma precio y hora.']],
    largo: [['Escogés del menú', 'Pizzas, calzones, entradas o un combo. Todo se va guardando en tu pedido.'], ['Ponés nombre y fecha', 'También podés dejar una nota: sin cebolla, partida en 12 o la hora que te sirve.'], ['Lo enviás por WhatsApp', 'Se abre el chat con el pedido escrito. Solo falta darle enviar.'], ['Tizón te confirma', 'Por el mismo chat acuerdan precio, hora y si es para recoger o entregar.']] },
  armador: { tipo: 'pizza', nav: 'Pizza a tu gusto', titulo: 'Armá tu pizza', texto: 'Escogé tamaño, salsa e ingredientes, y mirá cómo va quedando antes de pedirla.', boton: 'Armar una pizza', img: 'pz-macro', h1: 'Armá la pizza y mirá cómo queda', saludo: 'quiero pedir una pizza así:',
    grupos: [
      { k: 'size', t: 'Tamaño', o: [['Personal', '.74'], ['Mediana', '.87'], ['Grande', '1']], inicial: [1] },
      { k: 'salsa', t: 'Salsa', o: [['Tomate', '#c8321c'], ['Pesto', '#6f8f3a'], ['Blanca', '#f6e7c8']] },
      { k: 'ing', t: 'Ingredientes', varios: true, inicial: [0, 4], o: [['Pepperoni', 'pepperoni'], ['Hongos', 'hongos'], ['Aceitunas', 'aceitunas'], ['Piña', 'pina'], ['Albahaca', 'albahaca'], ['Chile dulce', 'chile']] },
    ] },
  portada: 'pz-portada',
  capas: { h2: 'De arriba hacia abajo', t: [['Encima', 'Lo que se ve primero'], ['En medio', 'Lo que se estira'], ['Abajo', 'Lo que sostiene todo']] },
  textos: { tipos: '¿Redonda o doblada?', empezar: 'Para empezar por algo', rail: 'Más para la mesa', menuH1: 'Todo el menú', menuP: 'Productos y precios de ejemplo.', buscar: 'Pepperoni, calzone…', tuPedido: 'Qué lleva el pedido', encargo: 'Tu pedido', vacio: 'La mesa está vacía', vacioP: 'Empezá por una pepperoni. Siempre funciona.', retiro: 'Ponés la fecha antes de enviar el pedido. La hora y si es para recoger o entregar se coordinan por WhatsApp.', retiroCorto: 'Paso a recoger', nota: 'Sin cebolla, partida en 12, hora aproximada', relacionados: 'Va bien en la misma mesa', antojo: '¿Ya hay hambre?', antojoP: 'Escribinos con lo que querés. El chat se abre con el mensaje listo.', opcion: (k) => (k === 'Pizzas' ? 'Tamaño' : 'Cantidad'), hueco: 'Esta tajada ya se la comieron', faqH2: 'Antes de pedir', comoH1: 'Del antojo al horno' },
  faqs: [
    { q: '¿Cómo hago un pedido?', a: 'Escogés del menú, indicás la fecha y tocás “Enviar por WhatsApp”. Se abre el chat con el pedido ya escrito.', desde: 'pedidos' },
    { q: '¿Cómo pido?', a: 'Buscás la pizza en el menú y tocás “Preguntar por WhatsApp”. Se abre el chat con el producto ya escrito.', solo: 'basica' },
    { q: '¿Hacen entregas?', a: 'Texto de ejemplo: aquí van las zonas, el costo y el tiempo de entrega.' },
    { q: '¿Puedo pedir mitad y mitad?', a: 'Texto de ejemplo: aquí se explica qué sabores se combinan y cómo se cobra.' },
    { q: '¿Cómo se paga?', a: 'Texto de ejemplo: aquí van las formas de pago.' },
    { q: '¿Cuál es el horario?', a: 'Texto de ejemplo: aquí van los días y las horas del horno.' },
  ],
};
