# Spongy · muestra de menú en línea

Propuesta de sitio para Spongy (donas, berlinas y queques por encargo, Guápiles). Hecho con Astro y Tailwind CSS.

- Contacto y redes: los públicos del negocio, en `src/data/store.ts`.
- **De ejemplo:** productos, sabores, combos, precios y fotos (generadas con IA). Se cambian en `src/data/store.ts` y `public/img/`.
- Los pedidos no pasan por ningún servidor: se arma un mensaje y se abre WhatsApp.
- Todas las páginas llevan `noindex` mientras sea una muestra.

```bash
npm install
npm run dev
npm run build
```

Se publica en GitHub Pages con `.github/workflows/deploy.yml` al subir cambios a `main`.
