// Lo que lee quien busca un sitio para su negocio: una página por rubro en /pagina-web/.
// No se ponen precios del servicio, plazos ni clientes: nada que no esté confirmado.
import { demos } from './index';
import type { Negocio } from './tipos';

export interface Pregunta { q: string; a: string }
interface Servicio {
  /** Dirección: /pagina-web/<ruta>/ */
  ruta: string;
  /** «Página web para …» */
  para: string;
  title: string; description: string; demoTitle: string; demoDescription: string;
  respuesta: string;
  resuelve: { t: string; p: string; img: string; alt: string }[];
  faqs: Pregunta[];
}

const s: Record<string, Servicio> = {
  donas: {
    ruta: 'reposterias', para: 'reposterías y ventas de donas',
    title: 'Página web para reposterías y ventas de donas en Costa Rica',
    description: 'Página web para reposterías: menú con fotos, queques a la medida y encargos con fecha que llegan escritos a tu WhatsApp. Probá la demo.',
    demoTitle: 'Demo de página web para repostería y donas: Pompa',
    demoDescription: 'Ejemplo de página web para una repostería: donas, combos por temporada, queque a la medida y encargos con fecha por WhatsApp. Marca ficticia.',
    respuesta: 'Una página web para repostería muestra tus donas, postres y queques con foto y precio, y recibe encargos con fecha. El cliente escoge tamaño, sabor y cobertura, y a tu WhatsApp llega todo escrito en un solo mensaje.',
    resuelve: [
      { t: 'El queque se arma en la pantalla', p: 'El cliente escoge tamaño, sabor, cobertura y mensaje, y ve el dibujo cambiar. Vos recibís las especificaciones completas en vez de veinte mensajes sueltos.', img: 'queque-vainilla', alt: 'Queque decorado de ejemplo' },
      { t: 'Cada encargo trae su fecha', p: 'El pedido pide el día antes de enviarse. Así sabés de entrada si te da tiempo de hornear.', img: 'berlina-fresa', alt: 'Berlina rellena de ejemplo' },
      { t: 'Las temporadas tienen su lugar', p: 'San Valentín, el Día de la Madre o Navidad van en su propia sección, con los combos de cada fecha.', img: 'navidad-donas', alt: 'Donas decoradas para Navidad' },
    ],
    faqs: [
      { q: '¿Cómo recibe encargos de queques una repostería por internet?', a: 'El cliente arma el queque en la página, pone la fecha y toca enviar. Se abre WhatsApp con el tamaño, el sabor, la cobertura y el mensaje ya escritos. La repostería confirma precio y disponibilidad por el mismo chat.' },
      { q: '¿El precio del queque a la medida sale automático?', a: 'En la demo no: el mensaje pregunta cuánto sale y vos lo confirmás. Los productos fijos, como las donas o las cajas, sí muestran su precio en el menú.' },
      { q: '¿Sirve si solo trabajo por encargo y no tengo local?', a: 'Sí. La página no necesita un local abierto: muestra lo que hacés, pide la fecha y deja la entrega o el retiro para coordinarlo por WhatsApp.' },
    ],
  },
  pizzeria: {
    ruta: 'pizzerias', para: 'pizzerías',
    title: 'Página web para pizzerías con pedidos por WhatsApp en Costa Rica',
    description: 'Página web para pizzerías: menú por tamaño, pizza al gusto con ingredientes y combos, con el pedido escrito en tu WhatsApp. Probá la demo.',
    demoTitle: 'Demo de página web para pizzería: Tizón',
    demoDescription: 'Ejemplo de página web para una pizzería: menú por tamaños, combos, pizza a tu gusto y pedido por WhatsApp. Marca ficticia.',
    respuesta: 'Una página web para pizzería muestra cada pizza con sus tamaños y precios, y deja que el cliente arme la suya. Escoge salsa e ingredientes, agrega bebidas o combos y el pedido completo llega escrito a tu WhatsApp.',
    resuelve: [
      { t: 'Una pizza, varios tamaños', p: 'Cada pizza muestra personal, mediana y grande con su precio. El cliente no tiene que preguntar cuánto vale cada una.', img: 'pz-pepperoni', alt: 'Pizza de pepperoni de ejemplo' },
      { t: 'La pizza al gusto se ve antes de pedirla', p: 'Escoge salsa e ingredientes y la pizza se va llenando. El mensaje trae la lista exacta para la cocina.', img: 'pz-macro', alt: 'Acercamiento a una pizza con queso y albahaca' },
      { t: 'Los combos venden la mesa completa', p: 'Día de partido, viernes o cumpleaños: cada combo tiene su foto, su precio y su botón.', img: 'pz-mesa', alt: 'Mesa con pizza y acompañamientos' },
    ],
    faqs: [
      { q: '¿Cómo funciona un pedido de pizza por WhatsApp desde la página?', a: 'El cliente escoge pizza y tamaño, la agrega al pedido, pone su nombre y la fecha, y toca enviar. WhatsApp se abre con todo escrito y la pizzería confirma precio, hora y entrega.' },
      { q: '¿Puede haber pizzas mitad y mitad?', a: 'La demo trae armador con tamaño, salsa e ingredientes. Una opción de mitad y mitad se puede plantear al adaptar el sitio a tu menú.' },
      { q: '¿Reemplaza a las aplicaciones de entrega?', a: 'No tiene que reemplazarlas. Es un canal propio: el pedido entra directo a tu WhatsApp y la entrega la coordinás vos.' },
    ],
  },
  soda: {
    ruta: 'sodas-y-restaurantes', para: 'sodas y restaurantes',
    title: 'Página web y menú digital para sodas y restaurantes en Costa Rica',
    description: 'Página web para sodas y restaurantes: menú digital, plato del día y casado al gusto, con pedidos escritos en tu WhatsApp. Probá la demo.',
    demoTitle: 'Demo de página web para soda: La Hornilla',
    demoDescription: 'Ejemplo de página web para una soda costarricense: casados, plato del día, casado a tu gusto y pedido por WhatsApp. Marca ficticia.',
    respuesta: 'Una página web para soda o restaurante pone el menú y el plato del día en un solo enlace, listo para compartir o imprimir en un código QR. El cliente escoge su casado y el pedido llega escrito a tu WhatsApp.',
    resuelve: [
      { t: 'El plato del día sin mandar fotos', p: 'Un solo enlace muestra lo que hay cada día. Quien pregunta «¿qué hay hoy?» lo ve sin esperar respuesta.', img: 'sd-arroz', alt: 'Arroz con pollo de ejemplo' },
      { t: 'El casado se arma completo', p: 'Carne, frijoles y acompañamientos quedan escogidos antes de escribir. El mensaje llega listo para la cocina.', img: 'sd-macro', alt: 'Acercamiento a un casado con maduro y ensalada' },
      { t: 'El mismo menú sirve en la mesa', p: 'El enlace se puede pasar a un código QR. En el celular abre directo, sin descargar un PDF ni una aplicación.', img: 'sd-mesa', alt: 'Mesa de soda con varios platos' },
    ],
    faqs: [
      { q: '¿Qué diferencia hay entre un menú en PDF y una página web para una soda?', a: 'El PDF hay que descargarlo y ampliarlo. La página se lee completa en el celular, tiene buscador y deja armar el pedido, que sale escrito por WhatsApp.' },
      { q: '¿Se puede usar como menú con código QR?', a: 'Sí. La página tiene su propio enlace y ese enlace se convierte en un código QR para las mesas, la entrada o los empaques.' },
      { q: '¿Una soda pequeña necesita el paquete completo?', a: 'No. El paquete Básica muestra el menú y un botón de WhatsApp. El carrito, el plato del día y el casado al gusto se suman en los otros paquetes.' },
    ],
  },
  cafeteria: {
    ruta: 'cafeterias', para: 'cafeterías',
    title: 'Página web para cafeterías con menú digital en Costa Rica',
    description: 'Página web para cafeterías: menú digital de café, desayunos y postres, bebidas al gusto y pedidos escritos en tu WhatsApp. Probá la demo.',
    demoTitle: 'Demo de página web para cafetería: Media Mañana',
    demoDescription: 'Ejemplo de página web para una cafetería: menú de café y desayunos, combos por hora, café a tu gusto y pedido por WhatsApp. Marca ficticia.',
    respuesta: 'Una página web para cafetería reúne el menú de café, desayunos y postres en un enlace que abre en cualquier celular. El cliente escoge tamaño, leche y extras, y el pedido para recoger llega escrito a tu WhatsApp.',
    resuelve: [
      { t: 'Cada bebida con sus opciones', p: 'Tamaño, tipo de leche y extras se escogen tocando. Nadie tiene que explicar el pedido por audio.', img: 'cf-frio', alt: 'Latte frío de ejemplo' },
      { t: 'Combos según la hora', p: 'Desayuno, cafecito de la tarde o café para una reunión: cada momento tiene su sección y su combo.', img: 'cf-mesa', alt: 'Mesa rosada con café, rollo de canela y tostada' },
      { t: 'También vende café para la casa', p: 'La bolsa de café en grano va en el mismo menú, con su presentación y su precio.', img: 'cf-grano', alt: 'Bolsa de café en grano de ejemplo' },
    ],
    faqs: [
      { q: '¿Qué debe tener la página web de una cafetería?', a: 'El menú con fotos y precios, el horario, la ubicación y una forma rápida de pedir. En estas demos el pedido se arma en la página y se envía por WhatsApp.' },
      { q: '¿Se pueden pedir cafés personalizados?', a: 'Sí. El armador deja escoger tamaño, leche y extras como canela, hielo o caramelo, y muestra cómo queda el vaso antes de enviar.' },
      { q: '¿Sirve para encargos de oficinas y reuniones?', a: 'Sí. El pedido lleva fecha y nota, y la demo incluye un combo de café y repostería para grupos.' },
    ],
  },
  hamburguesas: {
    ruta: 'hamburgueserias', para: 'hamburgueserías y comida rápida',
    title: 'Página web para hamburgueserías y comida rápida en Costa Rica',
    description: 'Página web para hamburgueserías: menú con combos, hamburguesa por capas y pedidos escritos en tu WhatsApp. Probá la demo.',
    demoTitle: 'Demo de página web para hamburguesas: Doble Turno',
    demoDescription: 'Ejemplo de página web para una hamburguesería: menú, combos, hamburguesa a tu gusto y pedido por WhatsApp. Marca ficticia.',
    respuesta: 'Una página web para hamburguesería muestra hamburguesas, papas y batidos con foto, y ofrece el combo en el mismo paso. El cliente quita o suma ingredientes y el pedido llega claro a tu WhatsApp, sin adivinar nada.',
    resuelve: [
      { t: 'Sola o en combo, en un toque', p: 'Cada hamburguesa muestra las dos opciones con su precio. El combo se ofrece justo cuando el cliente está escogiendo.', img: 'bg-clasica', alt: 'Hamburguesa clásica de ejemplo' },
      { t: 'La hamburguesa crece por capas', p: 'Pan, torta e ingredientes se ven apilarse. El «sin cebolla y con doble torta» queda escrito, no hablado.', img: 'bg-doble', alt: 'Hamburguesa doble de ejemplo' },
      { t: 'Las promociones tienen su día', p: 'Martes de dos, día de partido o medianoche: cada promoción vive en su sección en vez de perderse en una historia.', img: 'bg-mesa', alt: 'Mesa amarilla con hamburguesa, papas, aros y batido' },
    ],
    faqs: [
      { q: '¿Una página web sirve para un food truck o una ventana de comida rápida?', a: 'Sí. El menú abre con un enlace o un código QR y el pedido entra por WhatsApp. No hace falta un equipo especial: alcanza con el celular donde ya atendés.' },
      { q: '¿El cliente puede quitar ingredientes?', a: 'Sí. En el armador se marcan y desmarcan los ingredientes, y en cualquier pedido se puede agregar una nota como «sin cebolla».' },
      { q: '¿Se pueden cambiar los combos?', a: 'Sí, los combos de la demo son de ejemplo. En tu sitio van los tuyos, con sus días y sus precios.' },
    ],
  },
  marisqueria: {
    ruta: 'marisquerias', para: 'marisquerías',
    title: 'Página web para marisquerías y cevicherías en Costa Rica',
    description: 'Página web para marisquerías: menú de ceviches, pescado y arroces, especiales del día y pedidos escritos en tu WhatsApp. Probá la demo.',
    demoTitle: 'Demo de página web para marisquería: Contramarea',
    demoDescription: 'Ejemplo de página web para una marisquería: ceviches, pescado entero, especiales, ceviche a tu gusto y pedido por WhatsApp. Marca ficticia.',
    respuesta: 'Una página web para marisquería muestra ceviches, pescado y arroces en porción personal o para compartir, y destaca los especiales del día. El cliente arma su pedido y a tu WhatsApp llega con platos, cantidades y notas de alergias.',
    resuelve: [
      { t: 'Personal o para compartir', p: 'Cada plato muestra sus porciones y precios. Una familia calcula el pedido sin llamar.', img: 'mr-pescado', alt: 'Pescado entero frito de ejemplo' },
      { t: 'Especiales que cambian con la semana', p: 'Viernes de ceviche o domingo de playa tienen su propia sección, con foto y precio.', img: 'mr-mesa', alt: 'Mesa azul con ceviche, pescado y camarones' },
      { t: 'Las alergias quedan por escrito', p: 'El pedido tiene un espacio para notas. Un «sin camarón» llega en el mismo mensaje y no en un audio aparte.', img: 'mr-ceviche', alt: 'Ceviche de pescado de ejemplo' },
    ],
    faqs: [
      { q: '¿Cómo muestra la página un precio que cambia según la pesca?', a: 'La página aclara que el negocio confirma el precio por WhatsApp. El pedido llega primero y vos respondés con el monto del día.' },
      { q: '¿Se puede pedir ceviche personalizado?', a: 'Sí. El cliente escoge pescado, camarón o mixto, el picante y los acompañamientos, y ve el plato armarse antes de enviar.' },
      { q: '¿Funciona para un restaurante de playa con turistas?', a: 'Sí. El menú con fotos abre en el celular con un código QR. La demo está en español; otra versión en inglés se puede plantear al adaptar el sitio.' },
    ],
  },
};

export const servicios = demos.map((n) => ({ n, ...s[n.slug] }));
export const servicioDe = (n: Negocio) => servicios.find((x) => x.n.slug === n.slug);
export const TELEFONO = '+506 7298-7020';

export const generales: Pregunta[] = [
  { q: '¿Qué es Foody?', a: 'Foody es un servicio de páginas web con menú digital para negocios de comida en Costa Rica. Cada sitio lleva la marca, los productos y el WhatsApp del negocio, y el cliente envía su pedido ya escrito.' },
  { q: '¿Cómo llegan los pedidos?', a: 'Llegan al WhatsApp del negocio. El cliente escoge en la página, pone su nombre y la fecha, y se abre el chat con el pedido escrito. El negocio confirma precio, hora y entrega por ahí mismo.' },
  { q: '¿El sitio cobra comisión por pedido?', a: 'No. El pedido va directo del cliente a tu WhatsApp, sin una plataforma en el medio.' },
  { q: '¿Se puede pagar en línea?', a: 'Las demos no cobran en línea. El pago se acuerda por WhatsApp, con las formas que ya use el negocio, como SINPE Móvil o efectivo.' },
  { q: '¿Sirve como menú con código QR?', a: 'Sí. El menú tiene su propio enlace y con ese enlace se hace un código QR para las mesas, la vitrina o los empaques. Abre en el celular sin descargar nada.' },
  { q: '¿Cuánto cuesta una página web para un restaurante?', a: 'Depende del paquete y del tamaño del menú. Escribinos por WhatsApp qué vendés y cuál demo te gustó, y te respondemos con una cotización.' },
  { q: '¿Qué necesito para empezar?', a: 'El menú con precios, las fotos que tengás, el logo si ya existe y el número de WhatsApp donde querés recibir los pedidos.' },
  { q: '¿Los negocios de las demos existen?', a: 'No. Pompa, Tizón, La Hornilla, Media Mañana, Doble Turno y Contramarea son marcas ficticias. Sus productos, precios y fotos son de ejemplo.' },
];

/** Datos estructurados. Solo describen lo que la página dice; las marcas ficticias nunca se marcan como negocios. */
export const faqLd = (url: string, f: Pregunta[]) => ({ '@type': 'FAQPage', '@id': `${url}#preguntas`, inLanguage: 'es-CR', mainEntity: f.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })) });
export const marcaLd = (raiz: string) => ({ '@type': 'Organization', '@id': `${raiz}#foody`, name: 'Foody', url: raiz, logo: `${raiz}icono-512.png`, description: generales[0].a, areaServed: { '@type': 'Country', name: 'Costa Rica' }, contactPoint: { '@type': 'ContactPoint', contactType: 'sales', telephone: '+50672987020', url: 'https://wa.me/50672987020', availableLanguage: 'es' } });
