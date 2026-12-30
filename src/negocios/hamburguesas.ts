// MARCA FICTICIA para mostrar el rubro. Todo es de ejemplo.
import type { Negocio, Product } from './tipos';

const burger = (a: number, b: number) => [{ id: 's', label: 'Sola', price: a }, { id: 'c', label: 'Con papas y fresco', price: b }];
const pan = ['Pan brioche con ajonjolí'];
const products: Product[] = [
  { slug: 'la-clasica', img: 'bg-clasica', img2: 'bg-manos', name: 'La clásica', kind: 'Hamburguesas', taste: 'Res', options: burger(3900, 5600), ideal: ['solo', 'pareja'],
    layers: { cobertura: ['Lechuga', 'Tomate'], relleno: ['Torta de res', 'Queso cheddar'], masa: pan }, description: 'Carne, queso, lechuga y tomate. No hay que inventar lo que ya funciona.' },
  { slug: 'doble-turno', img: 'bg-doble', img2: 'bg-macro', name: 'La doble turno', kind: 'Hamburguesas', taste: 'Res', options: burger(5200, 6900), ideal: ['solo', 'grupo'],
    layers: { cobertura: ['Tocineta', 'Cebolla caramelizada'], relleno: ['Dos tortas aplastadas', 'Doble cheddar'], masa: pan }, description: 'Dos tortas aplastadas a la plancha, con la orilla crujiente. Trae servilletas de más.' },
  { slug: 'pollo-crujiente', img: 'bg-pollo', img2: 'bg-mesa', name: 'Pollo crujiente', kind: 'Hamburguesas', taste: 'Pollo', options: burger(4300, 6000), ideal: ['solo', 'pareja'],
    layers: { cobertura: ['Ensalada de repollo', 'Pepinillos'], relleno: ['Pollo empanizado', 'Mayonesa picante'], masa: pan }, description: 'Se oye el primer mordisco desde la otra mesa.' },
  { slug: 'papas-cargadas', img: 'bg-papas', img2: 'bg-mesa', name: 'Papas cargadas', kind: 'Para picar', taste: 'Queso', options: [{ id: '1', label: 'Personal', price: 2900 }, { id: '3', label: 'Para compartir', price: 5400 }], ideal: ['pareja', 'grupo'],
    layers: { cobertura: ['Tocineta', 'Cebollín'], relleno: ['Salsa de cheddar'], masa: ['Papas fritas'] }, description: 'Queso, tocineta y cebollín. Las de abajo son las mejores.' },
  { slug: 'aros-de-cebolla', img: 'bg-aros', img2: 'bg-macro', name: 'Aros de cebolla', kind: 'Para picar', taste: 'De la casa', options: [{ id: '8', label: '8 aros', price: 2400 }, { id: '16', label: '16 aros', price: 4400 }], ideal: ['pareja', 'grupo'],
    layers: { cobertura: ['Empanizado grueso'], relleno: ['Cebolla dulce'], masa: ['Con salsa rosada'] }, description: 'Gruesos y dorados, con salsa rosada para mojar.' },
  { slug: 'batido-de-la-casa', img: 'bg-batido', img2: 'bg-mesa', name: 'Batido de la casa', kind: 'Batidos', taste: 'Dulce', options: [{ id: 'm', label: 'Mediano', price: 2500 }, { id: 'g', label: 'Grande', price: 3200 }], ideal: ['solo', 'pareja'],
    layers: { cobertura: ['Crema batida', 'Cereza'], relleno: ['Fresa o chocolate'], masa: ['Helado y leche'] }, description: 'De fresa o de chocolate. Tan espeso que la pajilla se queda parada.' },
  { slug: 'combo-martes', img: 'bg-clasica', img2: 'bg-papas', name: 'Martes de dos', kind: 'Combos', season: 'martes', taste: 'Surtido', options: [{ id: '2', label: 'Para 2', price: 9800 }, { id: '4', label: 'Para 4', price: 18900 }], ideal: ['pareja'],
    layers: { cobertura: ['Dos clásicas'], relleno: ['Papas'], masa: ['Dos frescos'] }, description: 'Dos clásicas, dos frescos y unas papas en medio para negociar.' },
  { slug: 'combo-partido', img: 'bg-mesa', img2: 'bg-aros', name: 'La mesa del partido', kind: 'Combos', season: 'partido', taste: 'Surtido', options: [{ id: '4', label: 'Para 4', price: 24000 }, { id: '8', label: 'Para 8', price: 46000 }], ideal: ['grupo'],
    layers: { cobertura: ['Hamburguesas surtidas'], relleno: ['Papas cargadas', 'Aros de cebolla'], masa: ['Batidos'] }, description: 'Hamburguesas, papas, aros y batidos. Con las manos ocupadas nadie pelea por el control.' },
  { slug: 'combo-noche', img: 'bg-doble', img2: 'bg-batido', name: 'Antojo de medianoche', kind: 'Combos', season: 'noche', taste: 'Res', options: [{ id: '1', label: 'Para 1', price: 7500 }, { id: '2', label: 'Para 2', price: 14500 }], ideal: ['solo', 'pareja'],
    layers: { cobertura: ['Doble turno'], relleno: ['Aros de cebolla'], masa: ['Batido de chocolate'] }, description: 'Una doble, aros y batido para cuando la cena quedó muy lejos.' },
];

export const hamburguesas: Negocio = {
  slug: 'hamburguesas', name: 'Doble Turno', rubro: 'Hamburguesas', demo: true, tipoLd: 'Restaurant',
  gancho: 'Combos y hamburguesa por capas',
  tagline: 'Hamburguesas, papas y batidos con pedido por WhatsApp',
  description: 'Sitio de muestra con una marca ficticia de hamburguesas: menú, combos, hamburguesa a tu gusto y pedido por WhatsApp.',
  phoneDisplay: 'Aquí va tu número', phone: '', place: 'Aquí va tu dirección', social: [],
  tema: {
    '--font-display': '"Titan One", "Arial Black", system-ui, sans-serif',
    '--titular': '.76', '--color-azucar': '#fffcf3', '--color-algodon': '#ffeab5', '--color-cacao': '#2a0d0a', '--color-fresa': '#cf2318',
    '--color-yema': '#ffc81f', '--color-malta': '#775646', '--color-nube': '#f1dfb8', '--color-menta': '#ff9f7a', '--color-cielo': '#9ad5f3',
  },
  anuncios: ['Marca ficticia: productos, fotos y precios son de ejemplo', 'Hamburguesas, papas y batidos', 'El pedido llega escrito por WhatsApp'],
  hero: { img: 'bg-hero', alt: 'Plato rojo con hamburguesa doble, papas, aros de cebolla y salsa visto desde arriba', accion: 'Apachar el plato', lineas: ['Con las', 'dos manos', 'y sin pena'],
    texto: 'Hamburguesas a la plancha, papas y batidos. Escogés aquí y el pedido llega escrito al WhatsApp del negocio.', floats: [{ img: 'bg-flota', w: 720, h: 600 }] },
  cinta: ['doble queso', 'tocineta', 'aros de cebolla', 'pan brioche', 'papas cargadas', 'batidos', 'para llevar'],
  tipos: [
    { k: 'Hamburguesas', d: 'De res o de pollo, solas o con papas.', img: 'bg-doble' },
    { k: 'Para picar', d: 'Papas, aros y salsas.', img: 'bg-papas' },
    { k: 'Batidos', d: 'De fresa o chocolate.', img: 'bg-batido' },
    { k: 'Combos', d: 'Para dos, para el partido o para la noche.', img: 'bg-clasica' },
  ],
  products,
  classics: ['la-clasica', 'doble-turno', 'pollo-crujiente', 'papas-cargadas'],
  rail: ['combo-partido', 'batido-de-la-casa', 'aros-de-cebolla', 'combo-noche', 'papas-cargadas', 'la-clasica'],
  seasons: [
    { slug: 'martes', title: 'Martes de dos', when: 'Todos los martes', bg: '#e23a26', ink: '#fffcf3', img: 'bg-clasica', line: ['Hoy pagan', 'a medias'], blurb: 'Dos clásicas, dos frescos y unas papas en medio.' },
    { slug: 'partido', title: 'Día de partido', when: 'Cuando juega la Sele', bg: '#ffc81f', ink: '#2a0d0a', img: 'bg-mesa', line: ['Falta para', 'el pitazo'], blurb: 'Hamburguesas, papas, aros y batidos en el centro de la mesa.' },
    { slug: 'noche', title: 'Medianoche', when: 'Viernes y sábado', bg: '#8ccbef', ink: '#2a0d0a', img: 'bg-doble', line: ['Todavía hay', 'plancha'], blurb: 'Una doble con aros y batido para el que apenas va saliendo.' },
  ],
  especiales: { nav: 'Combos', combo: 'Combos', h1: 'Un combo para cada hambre', h2: 'El hambre pone el plan', texto: 'Los combos cambian según el día. Estos son una muestra.', boton: 'Combos', pregunta: 'Preguntar por este combo', foto: 'partido', fotoTexto: 'La mesa del partido' },
  mesa: { img: 'bg-mesa', alt: 'Mesa amarilla con hamburguesa, papas cargadas, aros de cebolla y batido', h2: 'La mesa se llena sola', puntos: [{ slug: 'la-clasica', x: 15, y: 38 }, { slug: 'papas-cargadas', x: 54, y: 15 }, { slug: 'aros-de-cebolla', x: 87, y: 58 }] },
  quiz: { h2: 'Tres preguntas y sale una hamburguesa', texto: 'Para cuando el hambre no deja pensar.', pasos: [
    { k: 'g', q: '¿Cuántos son?', o: [['solo', 'Yo y ya'], ['pareja', 'Dos'], ['grupo', 'Un montón']] },
    { k: 'm', q: '¿Qué se antoja?', o: [['Hamburguesas', 'Hamburguesa'], ['Para picar', 'Algo de picar'], ['Batidos', 'Un batido'], ['Combos', 'Un combo']] },
    { k: 'f', q: '¿A qué debería saber?', o: [['Res', 'A carne'], ['Pollo', 'A pollo'], ['Queso', 'A mucho queso'], ['Dulce', 'A postre'], ['Surtido', 'De todo un poco']] },
  ] },
  proceso: { h2: 'Pedir toma un mordisco', img: 'bg-manos', alt: 'Dos manos sosteniendo una hamburguesa con queso derretido',
    pasos: [['Escogés', 'La hamburguesa y lo que va al lado.'], ['Decís cuándo', 'Ponés la fecha y si pasás a recoger o querés entrega.'], ['Se abre WhatsApp', 'El pedido ya va escrito. Doble Turno te confirma precio y hora.']],
    largo: [['Escogés del menú', 'Hamburguesas, papas, batidos o un combo. Todo se va guardando en tu pedido.'], ['Ponés nombre y fecha', 'También podés dejar una nota: sin cebolla, término de la carne o la hora que te sirve.'], ['Lo enviás por WhatsApp', 'Se abre el chat con el pedido escrito. Solo falta darle enviar.'], ['Doble Turno te confirma', 'Por el mismo chat acuerdan precio, hora y si es para recoger o entregar.']] },
  armador: { tipo: 'hamburguesa', nav: 'Armá la tuya', titulo: 'Armá tu hamburguesa', texto: 'Escogé pan, torta e ingredientes, y mirá cómo crece capa por capa.', boton: 'Armar una hamburguesa', img: 'bg-macro', h1: 'Armá la hamburguesa y mirá cómo crece', saludo: 'quiero una hamburguesa así:',
    grupos: [
      { k: 'pan', t: 'Pan', o: [['Brioche', '#e59a3f'], ['Integral', '#a8703a'], ['Negro', '#4a3a36']] },
      { k: 'torta', t: 'Torta', o: [['Res', 'res'], ['Pollo crujiente', 'pollo'], ['Lentejas', 'lentejas']] },
      { k: 'ing', t: 'Ingredientes', varios: true, inicial: [0, 2, 3], o: [['Queso', 'queso'], ['Tocineta', 'tocineta'], ['Lechuga', 'lechuga'], ['Tomate', 'tomate'], ['Cebolla morada', 'cebolla'], ['Pepinillos', 'pepinillos'], ['Doble torta', 'doble']] },
    ] },
  portada: 'bg-portada',
  capas: { h2: 'De pan a pan', t: [['Arriba', 'Lo fresco'], ['En medio', 'A lo que vinimos'], ['Abajo', 'Lo que sostiene todo']] },
  textos: { tipos: '¿Sola o con papas?', empezar: 'Para empezar por algo', rail: 'Más para la mesa', menuH1: 'Todo el menú', menuP: 'Productos y precios de ejemplo.', buscar: 'Doble, papas…', tuPedido: 'Qué lleva el pedido', encargo: 'Tu pedido', vacio: 'La plancha está vacía', vacioP: 'Empezá por una clásica. Siempre funciona.', retiro: 'Ponés la fecha antes de enviar el pedido. La hora y si es para recoger o entregar se coordinan por WhatsApp.', retiroCorto: 'Paso a recoger', nota: 'Sin cebolla, bien cocida, hora aproximada', relacionados: 'Va bien al lado', antojo: '¿Ya hay hambre?', antojoP: 'Escribinos con lo que querés. El chat se abre con el mensaje listo.', opcion: (k) => (k === 'Hamburguesas' ? 'Cómo la querés' : 'Tamaño'), hueco: 'Esta ya se la comieron', faqH2: 'Antes de pedir', comoH1: 'Del antojo a la plancha' },
  faqs: [
    { q: '¿Cómo hago un pedido?', a: 'Escogés del menú, indicás la fecha y tocás “Enviar por WhatsApp”. Se abre el chat con el pedido ya escrito.', desde: 'pedidos' },
    { q: '¿Cómo pido?', a: 'Buscás la hamburguesa en el menú y tocás “Preguntar por WhatsApp”. Se abre el chat con el producto ya escrito.', solo: 'basica' },
    { q: '¿Hacen entregas?', a: 'Texto de ejemplo: aquí van las zonas, el costo y el tiempo de entrega.' },
    { q: '¿Tienen opción sin carne?', a: 'Texto de ejemplo: aquí se indican las opciones vegetarianas.' },
    { q: '¿Cómo se paga?', a: 'Texto de ejemplo: aquí van las formas de pago.' },
    { q: '¿Hasta qué hora atienden?', a: 'Texto de ejemplo: aquí van los días y las horas de la plancha.' },
  ],
};
