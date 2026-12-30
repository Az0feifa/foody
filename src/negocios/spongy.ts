// PROPUESTA para Spongy. Contacto y redes son los públicos del negocio;
// productos, sabores, combos y precios son de EJEMPLO.
import type { Faq, Negocio, Option, Product, Season } from './tipos';

const box = (u: number, six: number, doz: number): Option[] => [
  { id: 'u', label: '1 unidad', price: u }, { id: '6', label: 'Caja de 6', price: six }, { id: '12', label: 'Caja de 12', price: doz }];
const cake = (s: number, m: number, l: number): Option[] => [
  { id: 'p', label: 'Pequeño', price: s }, { id: 'm', label: 'Mediano', price: m }, { id: 'g', label: 'Grande', price: l }];
const combo = (a: number, b: number): Option[] => [{ id: '6', label: '6 piezas', price: a }, { id: '12', label: '12 piezas', price: b }];

export const products: Product[] = [
  { slug: 'dona-fresa', img: 'dona-fresa', img2: 'macro-dona', name: 'Dona rosada con chispas', kind: 'Donas', taste: 'Fruta', options: box(1000, 5500, 10000), ideal: ['antojo', 'compartir', 'fiesta'],
    layers: { cobertura: ['Glaseado de fresa', 'Chispas de colores'], relleno: ['Sin relleno'], masa: ['Masa esponjosa'] }, description: 'La de los antojos: glaseado de fresa brillante y chispas por todos lados.' },
  { slug: 'dona-chocolate', img: 'dona-chocolate', img2: 'macro-dona', name: 'Dona de chocolate', kind: 'Donas', taste: 'Chocolate', options: box(1000, 5500, 10000), ideal: ['antojo', 'compartir'],
    layers: { cobertura: ['Cobertura de chocolate', 'Virutas de chocolate'], relleno: ['Sin relleno'], masa: ['Masa esponjosa'] }, description: 'Chocolate sobre chocolate, con virutas que crujen al primer mordisco.' },
  { slug: 'dona-glaseada', img: 'dona-glaseada', img2: 'macro-dona', name: 'Dona glaseada', kind: 'Donas', taste: 'Glaseado', options: box(800, 4500, 8000), ideal: ['antojo', 'compartir'],
    layers: { cobertura: ['Glaseado de azúcar'], relleno: ['Sin relleno'], masa: ['Masa esponjosa'] }, description: 'La clásica. Capa fina de azúcar que se quiebra y masa suave por dentro.' },
  { slug: 'berlina-crema', img: 'berlina-crema', img2: 'macro-berlina', name: 'Berlina de crema', kind: 'Berlinas', taste: 'Crema', options: box(1200, 6500, 12000), ideal: ['antojo', 'compartir'],
    layers: { cobertura: ['Azúcar en polvo'], relleno: ['Crema pastelera'], masa: ['Masa esponjosa'] }, description: 'Rellena hasta el borde con crema pastelera y espolvoreada con azúcar.' },
  { slug: 'berlina-dulce-de-leche', img: 'berlina-dulce', img2: 'macro-berlina', name: 'Berlina de dulce de leche', kind: 'Berlinas', taste: 'Dulce de leche', options: box(1200, 6500, 12000), ideal: ['antojo', 'compartir'],
    layers: { cobertura: ['Azúcar granulada'], relleno: ['Dulce de leche'], masa: ['Masa esponjosa'] }, description: 'Se desborda apenas la mordés. Traé servilleta.' },
  { slug: 'berlina-fresa', img: 'berlina-fresa', img2: 'macro-berlina', name: 'Berlina de fresa', kind: 'Berlinas', taste: 'Fruta', options: box(1200, 6500, 12000), ideal: ['antojo', 'compartir'],
    layers: { cobertura: ['Azúcar granulada'], relleno: ['Jalea de fresa'], masa: ['Masa esponjosa'] }, description: 'Jalea de fresa ácida contra masa dulce. Buena con café.' },
  { slug: 'queque-vainilla', img: 'queque-vainilla', img2: 'macro-queque', name: 'Queque de vainilla con chispas', kind: 'Queques', taste: 'Crema', options: cake(15000, 22000, 32000), ideal: ['fiesta', 'compartir'],
    layers: { cobertura: ['Crema de mantequilla', 'Chispas de colores'], relleno: ['Crema de vainilla'], masa: ['Queque de vainilla'] }, description: 'Queque de cumpleaños de los de siempre, con chorreado de colores y crema en copos.' },
  { slug: 'queque-chocolate', img: 'queque-chocolate', img2: 'macro-queque', name: 'Queque de chocolate con fresas', kind: 'Queques', taste: 'Chocolate', options: cake(17000, 25000, 36000), ideal: ['fiesta', 'compartir'],
    layers: { cobertura: ['Ganache de chocolate', 'Fresas frescas'], relleno: ['Crema de chocolate'], masa: ['Queque de chocolate'] }, description: 'Ganache que chorrea, capas húmedas y una corona de fresas.' },
  { slug: 'combo-navidad-donas', img: 'navidad-donas', img2: 'navidad-berlinas', name: 'Combo navideño de donas', kind: 'Combos', season: 'navidad', taste: 'Surtido', options: combo(6500, 12000), ideal: ['compartir', 'fiesta'],
    layers: { cobertura: ['Glaseados rojo, verde y blanco', 'Copos de azúcar'], relleno: ['Sin relleno'], masa: ['Masa esponjosa'] }, description: 'Una caja de donas vestidas de Navidad, lista para poner en la mesa.' },
  { slug: 'combo-navidad-berlinas', img: 'navidad-berlinas', img2: 'navidad-donas', name: 'Combo navideño de berlinas', kind: 'Combos', season: 'navidad', taste: 'Fruta', options: combo(7500, 14000), ideal: ['compartir', 'fiesta'],
    layers: { cobertura: ['Azúcar en polvo'], relleno: ['Jalea de frutos rojos'], masa: ['Masa esponjosa'] }, description: 'Berlinas nevadas con azúcar y corazón de frutos rojos.' },
  { slug: 'combo-corazones', img: 'amor', img2: 'macro-dona', name: 'Caja de corazones', kind: 'Combos', season: 'amor', taste: 'Fruta', options: combo(6500, 12000), ideal: ['compartir'],
    layers: { cobertura: ['Glaseados rosado, rojo y blanco', 'Corazones de azúcar'], relleno: ['Sin relleno'], masa: ['Masa esponjosa'] }, description: 'Donas en forma de corazón para decirlo sin escribir una carta.' },
  { slug: 'combo-mama', img: 'mama', img2: 'macro-queque', name: 'Caja para mamá', kind: 'Combos', season: 'mama', taste: 'Glaseado', options: combo(7000, 13000), ideal: ['compartir'],
    layers: { cobertura: ['Glaseados lila y blanco', 'Flores comestibles'], relleno: ['Sin relleno'], masa: ['Masa esponjosa'] }, description: 'Donas con flores, en caja con cinta. Solo falta la tarjeta.' },
  { slug: 'combo-patrio', img: 'patria', img2: 'macro-dona', name: 'Combo tricolor', kind: 'Combos', season: 'patria', taste: 'Surtido', options: combo(6500, 12000), ideal: ['compartir', 'fiesta'],
    layers: { cobertura: ['Glaseados azul, blanco y rojo', 'Chispas tricolor'], relleno: ['Sin relleno'], masa: ['Masa esponjosa'] }, description: 'Azul, blanco y rojo para el acto cívico, la oficina o el desfile.' },
  { slug: 'combo-cumple', img: 'cumple', img2: 'dona-fresa', name: 'Torre de cumpleaños', kind: 'Combos', season: 'cumple', taste: 'Surtido', options: [{ id: '15', label: '15 donas', price: 14000 }, { id: '24', label: '24 donas', price: 21000 }], ideal: ['fiesta'],
    layers: { cobertura: ['Glaseados surtidos', 'Chispas y candelas'], relleno: ['Sin relleno'], masa: ['Masa esponjosa'] }, description: 'Una torre de donas en lugar de queque. Se sopla igual y nadie parte tajadas.' },
];

export const seasons: Season[] = [
  { slug: 'navidad', title: 'Navidad', when: 'Noviembre y diciembre', bg: '#d8283a', ink: '#ffffff', img: 'navidad-donas', line: ['Navidad', 'en caja'], blurb: 'Donas y berlinas vestidas de fiesta, para la posada o el tamal de la tarde.' },
  { slug: 'amor', title: 'Día del amor', when: '14 de febrero', bg: '#fc5482', ink: '#3b1420', img: 'amor', line: ['Corazones', 'con hueco'], blurb: 'Para la pareja, la amiga o el compa de oficina que siempre comparte el café.' },
  { slug: 'mama', title: 'Día de la Madre', when: '15 de agosto', bg: '#cdaff0', ink: '#3b1420', img: 'mama', line: ['Flores que', 'se comen'], blurb: 'Una caja con cinta que llega antes que el desayuno.' },
  { slug: 'patria', title: 'Mes de la patria', when: 'Setiembre', bg: '#2260da', ink: '#ffffff', img: 'patria', line: ['Azul, blanco', 'y dona'], blurb: 'Tricolor para la escuela, la oficina y el desfile de faroles.' },
  { slug: 'cumple', title: 'Cumpleaños', when: 'Todo el año', bg: '#fd8830', ink: '#3b1420', img: 'cumple', line: ['Soplá la', 'torre'], blurb: 'Donas apiladas con candelas, para quien no quiere partir queque.' },
];

const faqs: Faq[] = [
  { q: '¿Cómo hago un encargo?', a: 'Escogés lo que se te antoja en el menú, indicás la fecha y tocás “Enviar por WhatsApp”. Se abre el chat de Spongy con el pedido ya escrito.', desde: 'pedidos' },
  { q: '¿Cómo hago un pedido?', a: 'Buscás lo que se te antoja en el menú y tocás “Preguntar por WhatsApp”. Se abre el chat con el producto ya escrito.', solo: 'basica' },
  { q: '¿Dónde están?', a: 'En Coopevigua 2, Guápiles, Limón. El punto exacto de retiro se coordina por WhatsApp.' },
  { q: '¿Qué puedo encargar?', a: 'Donas, berlinas y queques. En fechas especiales también hay combos, como los navideños de donas y berlinas.' },
  { q: '¿Con cuánta anticipación pido?', a: 'Texto de ejemplo: aquí Spongy indica cuántos días necesita para cada tipo de encargo.' },
  { q: '¿Cómo se paga?', a: 'Texto de ejemplo: aquí van las formas de pago que Spongy acepta y si pide adelanto.' },
  { q: '¿Hacen entregas?', a: 'Texto de ejemplo: aquí van las zonas y el costo de entrega, si aplica. Mientras tanto, se consulta por WhatsApp.' },
];

export const spongy: Negocio = {
  slug: 'spongy', name: 'Spongy', rubro: 'Donas y queques', demo: false,
  tagline: 'Donas, berlinas y queques por encargo en Guápiles',
  description: 'Menú en línea de muestra para Spongy: donas, berlinas y queques por encargo en Coopevigua 2, Guápiles, Limón. Se pide directo por WhatsApp.',
  phoneDisplay: '+506 8577-5234', phone: '50685775234',
  place: 'Coopevigua 2, Guápiles, Limón', mapa: 'Coopevigua 2, Guápiles, Limón, Costa Rica', tipoLd: 'Bakery',
  direccionLd: { streetAddress: 'Coopevigua 2', addressLocality: 'Guápiles', addressRegion: 'Limón', addressCountry: 'CR' },
  social: [
    { name: 'Instagram', handle: '@spongy_cr', href: 'https://www.instagram.com/spongy_cr', icon: 'instagram' },
    { name: 'Facebook', handle: 'spongyCR', href: 'https://www.facebook.com/spongyCR', icon: 'facebook' },
    { name: 'TikTok', handle: '@spongy_cr1', href: 'https://www.tiktok.com/@spongy_cr1', icon: 'tiktok' },
  ],
  tema: {},
  anuncios: ['Sitio de muestra: productos, fotos y precios son de ejemplo', 'Donas, berlinas y queques por encargo en Guápiles', 'Se pide por WhatsApp al 8577-5234'],
  hero: { img: 'hero', alt: 'Dona con glaseado rosado y chispas vista desde arriba', accion: 'Apachar la dona', lineas: ['Se antoja,', 'se encarga,', 'se acaba'],
    texto: 'Donas, berlinas y queques por encargo en Coopevigua 2, Guápiles. Escogés aquí y el pedido le llega escrito al WhatsApp de Spongy.',
    floats: [{ img: 'float-choco', w: 720, h: 645 }, { img: 'float-berlina', w: 720, h: 672 }] },
  cinta: ['glaseadas', 'rellenas', 'con chispas', 'espolvoreadas', 'por docena', 'para compartir', 'para no compartir'],
  tipos: [
    { k: 'Donas', d: 'Glaseadas, con chispas o bañadas en chocolate.', img: 'dona-chocolate' },
    { k: 'Berlinas', d: 'Sin hueco, porque ahí va el relleno.', img: 'berlina-crema' },
    { k: 'Queques', d: 'Para soplar candelas.', img: 'queque-vainilla' },
    { k: 'Combos', d: 'Una caja distinta para cada fecha del año.', img: 'patria' },
  ],
  products, seasons, faqs,
  classics: ['dona-fresa', 'berlina-crema', 'dona-chocolate', 'berlina-dulce-de-leche'],
  rail: ['combo-cumple', 'combo-navidad-donas', 'queque-chocolate', 'combo-mama', 'berlina-fresa', 'combo-patrio', 'queque-vainilla'],
  especiales: { nav: 'Temporadas', combo: 'Combos de temporada', h1: 'Una caja para cada fecha', h2: 'Cada fecha trae su caja', texto: 'El menú cambia con el calendario. Estas temporadas son una muestra de cómo se vería cada una.', boton: 'Combos de temporada', pregunta: 'Preguntar por esta temporada', foto: 'navidad', fotoTexto: 'Combos navideños' },
  mesa: { img: 'mesa', alt: 'Mesa amarilla con donas rosadas, queque de chocolate con fresas, berlinas y café', h2: 'La mesa del café', puntos: [{ slug: 'dona-fresa', x: 19, y: 52 }, { slug: 'queque-chocolate', x: 53, y: 20 }, { slug: 'berlina-crema', x: 84, y: 56 }] },
  quiz: { h2: 'Tres preguntas y sale un antojo', texto: 'Para cuando querés todo y no sabés por dónde empezar.', pasos: [
    { k: 'g', q: '¿Para quién es?', o: [['antojo', 'Para mí'], ['compartir', 'Para compartir'], ['fiesta', 'Para una fiesta']] },
    { k: 'm', q: '¿Qué forma?', o: [['Donas', 'Con hueco'], ['Berlinas', 'Con relleno'], ['Queques', 'Con candelas'], ['Combos', 'En caja surtida']] },
    { k: 'f', q: '¿A qué debería saber?', o: [['Chocolate', 'Chocolate'], ['Fruta', 'Fresa'], ['Crema', 'Crema'], ['Dulce de leche', 'Dulce de leche'], ['Glaseado', 'Solo glaseado'], ['Surtido', 'De todo un poco']] },
  ] },
  proceso: { h2: 'Encargar toma un café', img: 'manos', alt: 'Manos bañando una dona en glaseado rosado',
    pasos: [['Escogés', 'Armás la caja con lo que se te antoja del menú o de la temporada.'], ['Ponés la fecha', 'Decís para cuándo lo necesitás y si lleva algún mensaje.'], ['Se abre WhatsApp', 'El pedido ya va escrito. Spongy te confirma precio, fecha y retiro.']],
    largo: [['Escogés del menú', 'Donas, berlinas, queques o el combo de la temporada. Todo se va guardando en tu pedido.'], ['Ponés nombre y fecha', 'También podés dejar una nota: el mensaje del queque, una alergia o la hora que te sirve.'], ['Lo enviás por WhatsApp', 'Se abre el chat de Spongy con el pedido escrito. Solo falta darle enviar.'], ['Spongy te confirma', 'Por el mismo chat acuerdan precio, fecha y punto de retiro.']] },
  armador: { tipo: 'queque', nav: 'Queque a tu gusto', titulo: 'Armá tu queque', texto: 'Escogé sabor, cobertura y mensaje, y mirá cómo va quedando antes de pedirlo.', boton: 'Diseñar un queque', img: 'macro-queque', h1: 'Armá el queque y mirá cómo queda', saludo: 'quiero encargar un queque así:',
    grupos: [
      { k: 'size', t: 'Tamaño', o: [['Pequeño', '.8'], ['Mediano', '.92'], ['Grande', '1']], inicial: [1] },
      { k: 'flavor', t: 'Sabor', o: [['Vainilla', '#f3cf83'], ['Chocolate', '#5b2c20'], ['Fresa', '#f08aa4'], ['Zanahoria', '#c9762f']] },
      { k: 'cover', t: 'Cobertura', o: [['Blanca', '#fffaf2'], ['Rosada', '#ff9dbb'], ['Menta', '#a9e3cf'], ['Celeste', '#9cd3f2'], ['Chocolate', '#6b3425']], inicial: [1] },
      { k: 'top', t: 'Encima', o: [['Chispas', 'chispas'], ['Fresas', 'fresas'], ['Candelas', 'candelas']] },
    ], campo: { t: 'Mensaje', valor: '¡Feliz cumple!', ayuda: 'Hasta 18 letras.' } },
  portada: 'mesa',
  capas: { h2: 'De afuera hacia adentro', t: [['Por fuera', 'Lo primero que se ve'], ['En medio', 'Lo que aparece al morder'], ['La base', 'Lo que sostiene todo']] },
  textos: { tipos: '¿Con hueco o sin hueco?', empezar: 'Para empezar por algo', rail: 'Más para la caja', menuH1: 'Todo el menú', menuP: 'Todo es por encargo. Productos y precios de ejemplo.', buscar: 'Chocolate, berlina…', tuPedido: 'Qué lleva la caja', encargo: 'Tu encargo', vacio: 'La caja está vacía', vacioP: 'Empezá por una dona. Siempre funciona.', retiro: 'Es por encargo: ponés la fecha antes de enviar el pedido y el retiro en Coopevigua 2, Guápiles, se coordina por WhatsApp.', retiroCorto: 'Retiro en Coopevigua 2', nota: 'Mensaje para el queque, alergias, hora aproximada', relacionados: 'Va bien en la misma caja', antojo: '¿Se antojó?', antojoP: 'Escribinos con la fecha y lo que querés. El chat se abre con el mensaje listo.', opcion: (k) => (k === 'Queques' ? 'Tamaño' : 'Cantidad'), hueco: 'Aquí solo quedó el hueco', faqH2: 'Antes de encargar', comoH1: 'Del antojo al chat' },
};
