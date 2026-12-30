// MARCA FICTICIA para mostrar el rubro. Todo es de ejemplo.
import type { Negocio, Product } from './tipos';

const plato = (a: number, b: number) => [{ id: '1', label: '1 plato', price: a }, { id: 'f', label: 'Con fresco', price: b }];
const products: Product[] = [
  { slug: 'casado-de-bistec', img: 'sd-casado', img2: 'sd-macro', name: 'Casado de bistec', kind: 'Almuerzos', taste: 'Carne', season: 'lunes', options: plato(3800, 4600), ideal: ['almuerzo', 'llevar'],
    layers: { cobertura: ['Bistec encebollado', 'Huevo frito'], relleno: ['Plátano maduro', 'Ensalada'], masa: ['Arroz', 'Frijoles negros'] }, description: 'Bistec encebollado, huevo, maduro y ensalada. Todo casado en el mismo plato.' },
  { slug: 'olla-de-carne', img: 'sd-olla', img2: 'sd-mesa', name: 'Olla de carne', kind: 'Almuerzos', taste: 'Carne', season: 'martes', options: plato(4200, 5000), ideal: ['almuerzo'],
    layers: { cobertura: ['Carne de res', 'Culantro'], relleno: ['Elote', 'Yuca', 'Zanahoria', 'Chayote'], masa: ['Caldo de res'] }, description: 'Caldo claro, carne suave y verduras en trozos grandes. Arregla cualquier día.' },
  { slug: 'arroz-con-pollo', img: 'sd-arroz', img2: 'sd-macro', name: 'Arroz con pollo', kind: 'Almuerzos', taste: 'Pollo', season: 'miercoles', options: plato(3500, 4300), ideal: ['almuerzo', 'llevar'],
    layers: { cobertura: ['Pollo desmenuzado'], relleno: ['Petit pois', 'Zanahoria', 'Chile dulce'], masa: ['Arroz con achiote'] }, description: 'Como el de las fiestas, pero sin esperar una fiesta. Con papas y ensalada.' },
  { slug: 'gallo-pinto', img: 'sd-pinto', img2: 'sd-mesa', name: 'Gallo pinto completo', kind: 'Desayunos', taste: 'De la casa', season: 'jueves', options: [{ id: '1', label: '1 plato', price: 2800 }, { id: 'c', label: 'Con café', price: 3400 }], ideal: ['desayuno'],
    layers: { cobertura: ['Huevo frito', 'Queso'], relleno: ['Plátano maduro', 'Tortilla'], masa: ['Arroz y frijoles'] }, description: 'Huevo, maduro, queso y tortilla. El día empieza después de esto.' },
  { slug: 'empanadas-de-queso', img: 'sd-empanadas', img2: 'sd-mesa', name: 'Empanadas de frijol con queso', kind: 'Antojos', taste: 'De la casa', season: 'viernes', options: [{ id: '1', label: '1 unidad', price: 900 }, { id: '4', label: '4 unidades', price: 3400 }], ideal: ['desayuno', 'llevar'],
    layers: { cobertura: ['Masa de maíz dorada'], relleno: ['Frijoles', 'Queso'], masa: ['Con pico de gallo'] }, description: 'De maíz, recién salidas. El queso todavía se estira.' },
  { slug: 'fresco-natural', img: 'sd-batido', img2: 'sd-mesa', name: 'Fresco de mora o mango', kind: 'Frescos', taste: 'Fruta', options: [{ id: 'v', label: 'Vaso', price: 1200 }, { id: 'j', label: 'Pichel', price: 3800 }], ideal: ['almuerzo', 'llevar', 'desayuno'],
    layers: { cobertura: ['Hielo'], relleno: ['Mora o mango'], masa: ['En agua o en leche'] }, description: 'Fruta, hielo y licuadora. Pedilo en agua o en leche.' },
];

export const soda: Negocio = {
  slug: 'soda', name: 'La Hornilla', rubro: 'Soda', demo: true, tipoLd: 'Restaurant',
  gancho: 'Plato del día y casado a tu gusto',
  tagline: 'Casados, pinto y frescos con pedido por WhatsApp',
  description: 'Sitio de muestra con una marca ficticia de soda: menú, plato del día, casado a tu gusto y pedido por WhatsApp.',
  phoneDisplay: 'Aquí va tu número', phone: '', place: 'Aquí va tu dirección', social: [],
  tema: {
    '--font-display': '"Bowlby One", Impact, system-ui, sans-serif',
    '--titular': '.82', '--color-azucar': '#fbfffc', '--color-algodon': '#d3f1ea', '--color-cacao': '#0c3238', '--color-fresa': '#d23a1c',
    '--color-yema': '#43c6b8', '--color-malta': '#4b6b6e', '--color-nube': '#c9e4df', '--color-menta': '#ffd25e', '--color-cielo': '#ffb59a',
  },
  anuncios: ['Marca ficticia: productos, fotos y precios son de ejemplo', 'Desayunos, casados y frescos naturales', 'El pedido llega escrito por WhatsApp'],
  hero: { img: 'sd-hero', alt: 'Casado con bistec, arroz, frijoles, maduro, ensalada y huevo visto desde arriba', accion: 'Apachar el casado', lineas: ['Ya está', 'servido,', 'vení'],
    texto: 'Desayunos, casados y frescos naturales. Escogés aquí y el pedido llega escrito al WhatsApp de la soda.', floats: [{ img: 'sd-empanada', w: 720, h: 401 }] },
  cinta: ['casados', 'pinto con huevo', 'olla de carne', 'maduros', 'empanadas', 'fresco de mora', 'para llevar'],
  tipos: [
    { k: 'Almuerzos', d: 'Casados, arroces y sopas del día.', img: 'sd-arroz' },
    { k: 'Desayunos', d: 'Pinto con todo.', img: 'sd-pinto' },
    { k: 'Antojos', d: 'Para media tarde.', img: 'sd-empanadas' },
    { k: 'Frescos', d: 'De fruta, en agua o en leche.', img: 'sd-batido' },
  ],
  products,
  classics: ['casado-de-bistec', 'gallo-pinto', 'arroz-con-pollo', 'empanadas-de-queso'],
  rail: ['olla-de-carne', 'fresco-natural', 'empanadas-de-queso', 'casado-de-bistec', 'gallo-pinto', 'arroz-con-pollo'],
  seasons: [
    { slug: 'lunes', title: 'Lunes', when: 'Plato del lunes', bg: '#43c6b8', ink: '#0c3238', img: 'sd-casado', line: ['Lunes', 'de casado'], blurb: 'La semana empieza con bistec encebollado, huevo y maduro.' },
    { slug: 'martes', title: 'Martes', when: 'Plato del martes', bg: '#fd8961', ink: '#0c3238', img: 'sd-olla', line: ['Martes', 'de olla'], blurb: 'Olla de carne con verduras en trozos grandes, hasta que se acabe.' },
    { slug: 'miercoles', title: 'Miércoles', when: 'Plato del miércoles', bg: '#83d0f9', ink: '#0c3238', img: 'sd-arroz', line: ['Miércoles', 'con pollo'], blurb: 'Arroz con pollo, papas y ensalada, como en los cumpleaños.' },
    { slug: 'jueves', title: 'Jueves', when: 'Plato del jueves', bg: '#fed041', ink: '#0c3238', img: 'sd-pinto', line: ['Pinto', 'todo el día'], blurb: 'Los jueves el pinto completo se sirve también al almuerzo.' },
    { slug: 'viernes', title: 'Viernes', when: 'Antojo del viernes', bg: '#fd96b1', ink: '#0c3238', img: 'sd-empanadas', line: ['Viernes', 'de empanada'], blurb: 'De frijol con queso, para comer aquí o llevar a la oficina.' },
  ],
  especiales: { nav: 'Plato del día', combo: 'Plato del día', h1: 'Qué hay cada día', h2: 'Hoy toca', texto: 'El plato del día de lunes a viernes. Es una muestra de cómo se vería la semana.', boton: 'Plato del día', pregunta: 'Preguntar si queda', foto: 'martes', fotoTexto: 'Martes de olla' },
  mesa: { img: 'sd-mesa', alt: 'Mesa turquesa con casado, empanadas, fresco de mora y café', h2: 'La mesa del almuerzo', puntos: [{ slug: 'casado-de-bistec', x: 26, y: 62 }, { slug: 'empanadas-de-queso', x: 59, y: 21 }, { slug: 'fresco-natural', x: 85, y: 37 }] },
  quiz: { h2: 'Tres preguntas y sale un plato', texto: 'Para cuando tenés hambre y no tenés ideas.', pasos: [
    { k: 'g', q: '¿Para cuándo es?', o: [['desayuno', 'Para el desayuno'], ['almuerzo', 'Para el almuerzo'], ['llevar', 'Para llevar']] },
    { k: 'm', q: '¿Qué se antoja?', o: [['Almuerzos', 'Un plato fuerte'], ['Desayunos', 'Un pinto'], ['Antojos', 'Algo de picar'], ['Frescos', 'Algo de tomar']] },
    { k: 'f', q: '¿A qué debería saber?', o: [['Carne', 'A carne'], ['Pollo', 'A pollo'], ['De la casa', 'A casa'], ['Fruta', 'A fruta']] },
  ] },
  proceso: { h2: 'Pedir toma un café', img: 'sd-empanadas', alt: 'Empanadas de maíz doradas con pico de gallo',
    pasos: [['Escogés', 'Del menú o del plato del día.'], ['Decís cuándo', 'Ponés la fecha y si pasás a recoger o querés entrega.'], ['Se abre WhatsApp', 'El pedido ya va escrito. La soda te confirma precio y hora.']],
    largo: [['Escogés del menú', 'Desayunos, almuerzos, antojos o frescos. Todo se va guardando en tu pedido.'], ['Ponés nombre y fecha', 'También podés dejar una nota: sin ensalada, doble maduro o la hora que te sirve.'], ['Lo enviás por WhatsApp', 'Se abre el chat con el pedido escrito. Solo falta darle enviar.'], ['La soda te confirma', 'Por el mismo chat acuerdan precio, hora y si es para recoger o entregar.']] },
  armador: { tipo: 'plato', nav: 'Casado a tu gusto', titulo: 'Armá tu casado', texto: 'Escogé la carne y los acompañamientos, y mirá cómo se va llenando el plato.', boton: 'Armar un casado', img: 'sd-macro', h1: 'Armá el casado y mirá cómo queda', saludo: 'quiero un casado así:',
    grupos: [
      { k: 'fuerte', t: 'El fuerte', o: [['Bistec', 'bistec'], ['Pollo', 'pollo'], ['Pescado', 'pescado']] },
      { k: 'frijol', t: 'Frijoles', o: [['Negros', '#2b1a1c'], ['Rojos', '#8c2f22']] },
      { k: 'ing', t: 'Acompañamientos', varios: true, inicial: [0, 1, 2], o: [['Maduro', 'maduro'], ['Ensalada', 'ensalada'], ['Huevo', 'huevo'], ['Picadillo', 'picadillo'], ['Tortilla', 'tortilla'], ['Aguacate', 'aguacate']] },
    ] },
  portada: 'sd-portada',
  capas: { h2: 'Qué trae el plato', t: [['El fuerte', 'Lo que se busca primero'], ['Al lado', 'Lo que acompaña'], ['La base', 'Lo que llena']] },
  textos: { tipos: '¿Desayuno o almuerzo?', empezar: 'Para empezar por algo', rail: 'Más para la mesa', menuH1: 'Todo el menú', menuP: 'Productos y precios de ejemplo.', buscar: 'Casado, pinto…', tuPedido: 'Qué lleva el pedido', encargo: 'Tu pedido', vacio: 'El plato está vacío', vacioP: 'Empezá por un casado. Siempre funciona.', retiro: 'Ponés la fecha antes de enviar el pedido. La hora y si es para recoger o entregar se coordinan por WhatsApp.', retiroCorto: 'Paso a recoger', nota: 'Sin ensalada, doble maduro, hora aproximada', relacionados: 'Va bien en la misma mesa', antojo: '¿Ya hay hambre?', antojoP: 'Escribinos con lo que querés. El chat se abre con el mensaje listo.', opcion: () => 'Opción', hueco: 'Aquí ya lavaron el plato', faqH2: 'Antes de pedir', comoH1: 'Del antojo al plato' },
  faqs: [
    { q: '¿Cómo hago un pedido?', a: 'Escogés del menú, indicás la fecha y tocás “Enviar por WhatsApp”. Se abre el chat con el pedido ya escrito.', desde: 'pedidos' },
    { q: '¿Cómo pido?', a: 'Buscás el plato en el menú y tocás “Preguntar por WhatsApp”. Se abre el chat con el plato ya escrito.', solo: 'basica' },
    { q: '¿Cuál es el horario?', a: 'Texto de ejemplo: aquí van los días y las horas de desayuno y almuerzo.' },
    { q: '¿Llevan a la oficina?', a: 'Texto de ejemplo: aquí van las zonas y el costo de entrega.' },
    { q: '¿Cómo se paga?', a: 'Texto de ejemplo: aquí van las formas de pago.' },
    { q: '¿Tienen opciones sin carne?', a: 'Texto de ejemplo: aquí se indican los platos vegetarianos.' },
  ],
};
