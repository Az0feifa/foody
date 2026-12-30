import { cafeteria } from './cafeteria';
import { donas } from './donas';
import { hamburguesas } from './hamburguesas';
import { marisqueria } from './marisqueria';
import { pizzeria } from './pizzeria';
import { soda } from './soda';
import { spongy } from './spongy';

// Para sumar un negocio: crear su archivo y agregarlo aquí. Las rutas salen solas.
export const negocios = [donas, pizzeria, soda, cafeteria, hamburguesas, marisqueria, spongy];
export const demos = negocios.filter((n) => n.demo);
export const paquetes = [
  { id: 'basica', name: 'Básica' },
  { id: 'pedidos', name: 'Pedidos' },
  { id: 'completa', name: 'Completa' },
] as const;
export const rutas = () => negocios.map((n) => ({ params: { negocio: n.slug }, props: { n } }));
export * from './util';
export type * from './tipos';
