// Todo lo que cambia de un negocio a otro. El diseño y las animaciones son compartidos.
export type Paquete = 'basica' | 'pedidos' | 'completa';
export interface Option { id: string; label: string; price: number }
export interface Product {
  slug: string; img: string; img2: string; name: string; kind: string; taste: string; season?: string;
  options: Option[]; layers: { cobertura: string[]; relleno: string[]; masa: string[] };
  description: string; ideal: string[];
}
export interface Season { slug: string; title: string; when: string; bg: string; ink: string; img: string; line: string[]; blurb: string }
export interface Faq { q: string; a: string; desde?: Paquete; solo?: 'basica' }
export interface Negocio {
  slug: string; name: string; rubro: string;
  /** false: propuesta para un negocio real. No sale en el selector ni muestra la barra. */
  demo: boolean;
  /** Lo que se destaca en el panel de la portada. */
  gancho?: string;
  tagline: string; description: string;
  phoneDisplay: string;
  /** Solo cuenta en negocios reales: las marcas ficticias escriben al número de ventas (util.ts). */
  phone: string;
  place: string; mapa?: string; direccionLd?: Record<string, string>; tipoLd: string;
  social: { name: string; handle: string; href: string; icon: string }[];
  /** Variables de color y fuente de titulares. */
  tema: Record<string, string>;
  anuncios: string[];
  hero: { img: string; alt: string; accion: string; lineas: string[]; texto: string; floats: { img: string; w: number; h: number }[] };
  cinta: string[];
  tipos: { k: string; d: string; img: string; tinta?: 'azucar' }[];
  products: Product[]; classics: string[]; rail: string[];
  seasons: Season[];
  especiales: { nav: string; combo: string; h1: string; h2: string; texto: string; boton: string; pregunta: string; foto: string; fotoTexto: string };
  mesa: { img: string; alt: string; h2: string; puntos: { slug: string; x: number; y: number }[] };
  quiz: { h2: string; texto: string; pasos: { k: string; q: string; o: string[][] }[] };
  proceso: { h2: string; img: string; alt: string; pasos: string[][]; largo: string[][] };
  armador: { tipo: 'queque' | 'pizza' | 'plato' | 'cafe' | 'hamburguesa' | 'ceviche'; nav: string; titulo: string; texto: string; boton: string; img: string; h1: string; saludo: string; grupos: { k: string; t: string; o: string[][]; varios?: boolean; inicial?: number[] }[]; campo?: { t: string; valor: string; ayuda: string } };
  portada: string;
  capas: { h2: string; t: string[][] };
  textos: { tipos: string; empezar: string; rail: string; menuH1: string; menuP: string; buscar: string; tuPedido: string; encargo: string; vacio: string; vacioP: string; retiro: string; retiroCorto: string; nota: string; relacionados: string; antojo: string; antojoP: string; opcion: (kind: string) => string; hueco: string; faqH2: string; comoH1: string };
  faqs: Faq[];
}
