// MARCA FICTICIA para mostrar el rubro. Todo es de ejemplo.
import type { Negocio, Product } from './tipos';
import { tres } from './util';

const taza = (a: number, b: number, c: number) => tres('t', a, b, c, ['Pequeño', 'Mediano', 'Grande']);
const unidad = (a: number, b: number) => [{ id: '1', label: '1 unidad', price: a }, { id: '2', label: '2 unidades', price: b }];
const products: Product[] = [
  { slug: 'capuchino', img: 'cf-capuchino', img2: 'cf-macro', name: 'Capuchino', kind: 'Café', taste: 'Cremoso', options: taza(1500, 1900, 2300), ideal: ['manana', 'tarde'],
    layers: { cobertura: ['Espuma de leche'], relleno: ['Leche al vapor'], masa: ['Espresso doble'] }, description: 'Espresso doble y leche al vapor. La espuma aguanta hasta el último trago.' },
  { slug: 'cafe-chorreado', img: 'cf-chorreado', img2: 'cf-grano', name: 'Café chorreado', kind: 'Café', taste: 'Fuerte', options: taza(1000, 1300, 1600), ideal: ['manana', 'trabajar'],
    layers: { cobertura: ['Aroma recién molido'], relleno: ['Agua caliente, sin apuro'], masa: ['Café de tueste medio'] }, description: 'En bolsita de tela y sin apuro, como en la casa de la abuela.' },
  { slug: 'latte-frio', img: 'cf-frio', img2: 'cf-mesa', name: 'Latte frío', kind: 'Café', taste: 'Cremoso', options: taza(1900, 2300, 2700), ideal: ['tarde', 'trabajar'],
    layers: { cobertura: ['Espresso'], relleno: ['Leche fría'], masa: ['Hielo'] }, description: 'Leche, hielo y espresso por encima. Revolvelo o dejalo bonito.' },
  { slug: 'cafe-en-grano', img: 'cf-grano', img2: 'cf-chorreado', name: 'Café en grano', kind: 'Café', taste: 'Fuerte', options: [{ id: '250', label: '250 g', price: 4500 }, { id: '500', label: '500 g', price: 8500 }], ideal: ['trabajar'],
    layers: { cobertura: ['Notas de ejemplo: panela'], relleno: ['Notas de ejemplo: cacao'], masa: ['Tueste medio'] }, description: 'Para chorrear en casa. Pedilo en grano o molido.' },
  { slug: 'tostada-de-aguacate', img: 'cf-tostada', img2: 'cf-mesa', name: 'Tostada de aguacate', kind: 'Desayunos', taste: 'Salado', options: [{ id: '1', label: 'Con un huevo', price: 3200 }, { id: '2', label: 'Con dos huevos', price: 3800 }], ideal: ['manana'],
    layers: { cobertura: ['Huevo pochado', 'Chile en hojuelas'], relleno: ['Aguacate majado'], masa: ['Pan de masa madre'] }, description: 'Pan grueso, aguacate y un huevo que se rompe apenas lo tocás.' },
  { slug: 'croissant-de-jamon', img: 'cf-croissant', img2: 'cf-mesa', name: 'Croissant de jamón y queso', kind: 'Desayunos', taste: 'Salado', options: unidad(2800, 5200), ideal: ['manana', 'trabajar'],
    layers: { cobertura: ['Capas de mantequilla'], relleno: ['Jamón', 'Queso derretido'], masa: ['Masa hojaldrada'] }, description: 'Crujiente por fuera, derretido por dentro. Deja boronas, sí.' },
  { slug: 'rollo-de-canela', img: 'cf-rollo', img2: 'cf-mesa', name: 'Rollo de canela', kind: 'Dulces', taste: 'Dulce', options: unidad(2000, 3800), ideal: ['tarde'],
    layers: { cobertura: ['Glaseado de queso crema'], relleno: ['Canela', 'Azúcar moreno'], masa: ['Pan suave'] }, description: 'Se desenrolla desde afuera y se pelea por el centro.' },
  { slug: 'combo-manana', img: 'cf-mesa', img2: 'cf-tostada', name: 'Desayuno para dos', kind: 'Combos', season: 'manana', taste: 'Surtido', options: [{ id: '2', label: 'Para 2', price: 9500 }, { id: '4', label: 'Para 4', price: 18000 }], ideal: ['manana'],
    layers: { cobertura: ['Capuchino', 'Latte frío'], relleno: ['Tostada de aguacate'], masa: ['Rollo de canela'] }, description: 'Dos cafés, tostada y rollo de canela para compartir. O para fingir que se comparte.' },
  { slug: 'combo-tarde', img: 'cf-rollo', img2: 'cf-capuchino', name: 'El cafecito de las tres', kind: 'Combos', season: 'tarde', taste: 'Dulce', options: [{ id: '1', label: 'Para 1', price: 3200 }, { id: '2', label: 'Para 2', price: 6000 }], ideal: ['tarde'],
    layers: { cobertura: ['Glaseado de queso crema'], relleno: ['Rollo de canela'], masa: ['Café chorreado'] }, description: 'Café chorreado con algo dulce, a la hora en que el día se pone largo.' },
  { slug: 'combo-reunion', img: 'cf-croissant', img2: 'cf-frio', name: 'Café para la reunión', kind: 'Combos', season: 'reunion', taste: 'Surtido', options: [{ id: '6', label: 'Para 6', price: 21000 }, { id: '12', label: 'Para 12', price: 39000 }], ideal: ['trabajar'],
    layers: { cobertura: ['Mini croissants'], relleno: ['Jamón y queso'], masa: ['Café chorreado en termo'] }, description: 'Croissants y café en termo. La reunión pudo ser un correo, pero así se perdona.' },
];

export const cafeteria: Negocio = {
  slug: 'cafeteria', name: 'Media Mañana', rubro: 'Cafetería', demo: true, tipoLd: 'CafeOrCoffeeShop',
  gancho: 'Combos por momento y café a tu gusto',
  tagline: 'Café, desayunos y dulces con pedido por WhatsApp',
  description: 'Sitio de muestra con una marca ficticia de cafetería: menú, combos, café a tu gusto y pedido por WhatsApp.',
  phoneDisplay: 'Aquí va tu número', phone: '', place: 'Aquí va tu dirección', social: [],
  tema: {
    '--font-display': '"Caprasimo", "Cooper Black", Georgia, serif',
    '--titular': '.84', '--color-azucar': '#fffafa', '--color-algodon': '#ffe1ea', '--color-cacao': '#3a160f', '--color-fresa': '#b51f5f',
    '--color-yema': '#ff9fc0', '--color-malta': '#80574c', '--color-nube': '#f4d3dc', '--color-menta': '#ffd86b', '--color-cielo': '#a9dcc6',
  },
  anuncios: ['Marca ficticia: productos, fotos y precios son de ejemplo', 'Café, desayunos y algo dulce para la tarde', 'El pedido llega escrito por WhatsApp'],
  hero: { img: 'cf-hero', alt: 'Capuchino con arte en la espuma visto desde arriba', accion: 'Apachar la taza', lineas: ['Primero', 'café,', 'luego todo'],
    texto: 'Café chorreado, desayunos y algo dulce. Escogés aquí y el pedido llega escrito al WhatsApp de la cafetería.', floats: [{ img: 'cf-flota', w: 720, h: 600 }] },
  cinta: ['chorreado', 'capuchino', 'rollos de canela', 'latte frío', 'croissants', 'café en grano', 'para llevar'],
  tipos: [
    { k: 'Café', d: 'Chorreado, con leche, frío o en grano.', img: 'cf-frio' },
    { k: 'Desayunos', d: 'Para arrancar con algo serio.', img: 'cf-tostada' },
    { k: 'Dulces', d: 'Para acompañar el café.', img: 'cf-rollo' },
    { k: 'Combos', d: 'Para la mañana, la tarde o la reunión.', img: 'cf-croissant' },
  ],
  products,
  classics: ['capuchino', 'cafe-chorreado', 'tostada-de-aguacate', 'rollo-de-canela'],
  rail: ['combo-manana', 'latte-frio', 'croissant-de-jamon', 'cafe-en-grano', 'rollo-de-canela', 'capuchino'],
  seasons: [
    { slug: 'manana', title: 'En la mañana', when: 'Hasta las once', bg: '#ff9fc0', ink: '#3a160f', img: 'cf-mesa', line: ['Hoy sí se', 'desayuna'], blurb: 'Dos cafés, tostada de aguacate y un rollo de canela en el centro.' },
    { slug: 'tarde', title: 'En la tarde', when: 'A eso de las tres', bg: '#a9dcc6', ink: '#3a160f', img: 'cf-rollo', line: ['El cafecito', 'de las tres'], blurb: 'Café chorreado con algo dulce, cuando todavía falta para salir.' },
    { slug: 'reunion', title: 'Para la reunión', when: 'Por encargo', bg: '#cdaef0', ink: '#3a160f', img: 'cf-croissant', line: ['Nadie falta', 'si hay café'], blurb: 'Croissants y café en termo, listos para servir en la oficina.' },
  ],
  especiales: { nav: 'Combos', combo: 'Combos', h1: 'Un café para cada hora', h2: 'Según la hora, el combo', texto: 'Los combos cambian con el momento del día. Estos son una muestra.', boton: 'Combos', pregunta: 'Preguntar por este combo', foto: 'manana', fotoTexto: 'Desayuno para dos' },
  mesa: { img: 'cf-mesa', alt: 'Mesa rosada con capuchino, rollo de canela, tostada de aguacate y latte frío', h2: 'La mesa de la ventana', puntos: [{ slug: 'capuchino', x: 17, y: 50 }, { slug: 'rollo-de-canela', x: 47, y: 17 }, { slug: 'tostada-de-aguacate', x: 81, y: 51 }] },
  quiz: { h2: 'Tres preguntas y sale un café', texto: 'Para antes del primer café, cuando decidir cuesta.', pasos: [
    { k: 'g', q: '¿Para qué momento?', o: [['manana', 'Para arrancar'], ['tarde', 'Para la tarde'], ['trabajar', 'Para trabajar']] },
    { k: 'm', q: '¿Qué se antoja?', o: [['Café', 'Un café'], ['Desayunos', 'Algo de comer'], ['Dulces', 'Algo dulce'], ['Combos', 'Un combo']] },
    { k: 'f', q: '¿Cómo te gusta?', o: [['Fuerte', 'Fuerte'], ['Cremoso', 'Cremoso'], ['Dulce', 'Dulce'], ['Salado', 'Salado'], ['Surtido', 'De todo un poco']] },
  ] },
  proceso: { h2: 'Pedir toma un sorbo', img: 'cf-chorreado', alt: 'Chorreador de madera colando café en un jarro de lata esmaltada',
    pasos: [['Escogés', 'El café y algo para acompañarlo.'], ['Decís cuándo', 'Ponés la fecha y si pasás a recoger o querés entrega.'], ['Se abre WhatsApp', 'El pedido ya va escrito. La cafetería te confirma precio y hora.']],
    largo: [['Escogés del menú', 'Café, desayunos, dulces o un combo. Todo se va guardando en tu pedido.'], ['Ponés nombre y fecha', 'También podés dejar una nota: sin azúcar, leche de avena o la hora que te sirve.'], ['Lo enviás por WhatsApp', 'Se abre el chat con el pedido escrito. Solo falta darle enviar.'], ['La cafetería te confirma', 'Por el mismo chat acuerdan precio, hora y si es para recoger o entregar.']] },
  armador: { tipo: 'cafe', nav: 'Armá tu café', titulo: 'Armá tu café', texto: 'Escogé tamaño, leche y lo que va encima, y mirá cómo se llena el vaso.', boton: 'Armar un café', img: 'cf-macro', h1: 'Armá el café y mirá cómo queda', saludo: 'quiero un café así:',
    grupos: [
      { k: 'size', t: 'Tamaño', o: [['Pequeño', '.76'], ['Mediano', '.88'], ['Grande', '1']], inicial: [1] },
      { k: 'leche', t: 'Leche', o: [['Entera', '#fff1da'], ['De avena', '#ecd6ae'], ['De almendra', '#f3dcc4'], ['Sin leche', '#4a2213']] },
      { k: 'ing', t: 'Y además', varios: true, inicial: [0, 1], o: [['Espuma', 'espuma'], ['Canela', 'canela'], ['Hielo', 'hielo'], ['Caramelo', 'caramelo'], ['Shot extra', 'shot']] },
    ] },
  portada: 'cf-portada',
  capas: { h2: 'De la espuma al fondo', t: [['Arriba', 'Lo primero que se prueba'], ['En medio', 'Lo que le da cuerpo'], ['Al fondo', 'Lo que te despierta']] },
  textos: { tipos: '¿Con leche o sin leche?', empezar: 'Para empezar el día', rail: 'Más para la mesa', menuH1: 'Todo el menú', menuP: 'Productos y precios de ejemplo.', buscar: 'Capuchino, tostada…', tuPedido: 'Qué lleva el pedido', encargo: 'Tu pedido', vacio: 'La taza está vacía', vacioP: 'Empezá por un chorreado. Siempre funciona.', retiro: 'Ponés la fecha antes de enviar el pedido. La hora y si es para recoger o entregar se coordinan por WhatsApp.', retiroCorto: 'Paso a recoger', nota: 'Leche de avena, sin azúcar, hora aproximada', relacionados: 'Va bien con el café', antojo: '¿Ya hace falta otro?', antojoP: 'Escribinos con lo que querés. El chat se abre con el mensaje listo.', opcion: (k) => (k === 'Café' ? 'Tamaño' : 'Opción'), hueco: 'Esta taza ya se la tomaron', faqH2: 'Antes de pedir', comoH1: 'Del antojo a la taza' },
  faqs: [
    { q: '¿Cómo hago un pedido?', a: 'Escogés del menú, indicás la fecha y tocás “Enviar por WhatsApp”. Se abre el chat con el pedido ya escrito.', desde: 'pedidos' },
    { q: '¿Cómo pido?', a: 'Buscás el producto en el menú y tocás “Preguntar por WhatsApp”. Se abre el chat con el producto ya escrito.', solo: 'basica' },
    { q: '¿Cuál es el horario?', a: 'Texto de ejemplo: aquí van los días y las horas de la cafetería.' },
    { q: '¿Tienen leche vegetal?', a: 'Texto de ejemplo: aquí se indican las opciones y si tienen costo extra.' },
    { q: '¿Hacen café para eventos?', a: 'Texto de ejemplo: aquí va el mínimo de personas y con cuánto tiempo avisar.' },
    { q: '¿Cómo se paga?', a: 'Texto de ejemplo: aquí van las formas de pago.' },
  ],
};
