// MARCA FICTICIA para mostrar el rubro. Todo es de ejemplo.
import type { Negocio } from './tipos';
import { products, seasons, spongy } from './spongy';

export const donas: Negocio = {
  ...spongy,
  slug: 'donas', name: 'Pompa', rubro: 'Donas', demo: true,
  gancho: 'Encargos por fecha y queques a la medida',
  tagline: 'Donas, berlinas y queques por encargo',
  description: 'Sitio de muestra con una marca ficticia de donas: menú, combos por temporada, queque a la medida y pedido por WhatsApp.',
  phoneDisplay: 'Aquí va tu número', phone: '', place: 'Aquí va tu dirección', mapa: undefined, direccionLd: undefined, social: [],
  tema: {
    '--color-azucar': '#fffdf6', '--color-algodon': '#ffe9b8', '--color-cacao': '#1d2454', '--color-fresa': '#e02f6b',
    '--color-yema': '#86cdf7', '--color-malta': '#5f6489', '--color-nube': '#dcdff0', '--color-menta': '#ffc4d6', '--color-cielo': '#ffd66b',
  },
  anuncios: ['Marca ficticia: productos, fotos y precios son de ejemplo', 'Donas, berlinas y queques por encargo', 'El pedido llega escrito por WhatsApp'],
  hero: { ...spongy.hero, lineas: ['Redondas,', 'rellenas,', 'tuyas'], texto: 'Donas, berlinas y queques por encargo. Escogés aquí y el pedido llega escrito al WhatsApp del negocio.' },
  products, seasons,
  especiales: { ...spongy.especiales },
  proceso: {
    ...spongy.proceso,
    pasos: [['Escogés', 'Armás la caja con lo que se te antoja del menú o de la temporada.'], ['Ponés la fecha', 'Decís para cuándo lo necesitás y si lleva algún mensaje.'], ['Se abre WhatsApp', 'El pedido ya va escrito. Pompa te confirma precio, fecha y retiro.']],
    largo: [['Escogés del menú', 'Donas, berlinas, queques o el combo de la temporada. Todo se va guardando en tu pedido.'], ['Ponés nombre y fecha', 'También podés dejar una nota: el mensaje del queque, una alergia o la hora que te sirve.'], ['Lo enviás por WhatsApp', 'Se abre el chat con el pedido escrito. Solo falta darle enviar.'], ['Pompa te confirma', 'Por el mismo chat acuerdan precio, fecha y punto de retiro.']],
  },
  textos: { ...spongy.textos, retiro: 'Es por encargo: ponés la fecha antes de enviar el pedido y el retiro se coordina por WhatsApp.', retiroCorto: 'Retiro en el local' },
  faqs: [
    { q: '¿Cómo hago un encargo?', a: 'Escogés lo que se te antoja en el menú, indicás la fecha y tocás “Enviar por WhatsApp”. Se abre el chat con el pedido ya escrito.', desde: 'pedidos' },
    { q: '¿Cómo hago un pedido?', a: 'Buscás lo que se te antoja en el menú y tocás “Preguntar por WhatsApp”. Se abre el chat con el producto ya escrito.', solo: 'basica' },
    { q: '¿Con cuánta anticipación pido?', a: 'Texto de ejemplo: aquí el negocio indica cuántos días necesita para cada tipo de encargo.' },
    { q: '¿Cómo se paga?', a: 'Texto de ejemplo: aquí van las formas de pago y si se pide adelanto.' },
    { q: '¿Hacen entregas?', a: 'Texto de ejemplo: aquí van las zonas y el costo de entrega, si aplica.' },
    { q: '¿Dónde están?', a: 'Texto de ejemplo: aquí van la dirección y el horario.' },
  ],
};
