# Demo concesionaria (Vite + React + Tailwind)

## Correr local
npm install
npm run dev

## Deploy en Vercel
1. Subí la carpeta a un repo de GitHub.
2. En vercel.com → Add New Project → importá el repo (detecta Vite solo) → Deploy.
   O por CLI: `npm i -g vercel && vercel --prod`

## Clonar para otro cliente (5 min)
1. Editá SOLO `src/config.ts`: negocio, colores, contacto, financiación, bot y catálogo.
2. Logo en imagen: copialo a `public/logo.png` y poné `logoUrl: '/logo.png'`.
3. Fotos: pegá la URL en `imagen` de cada moto (vacío = ilustración automática).
4. Cambiá el `<title>` y la description en `index.html`.

## Estructura
src/config.ts              ← datos del cliente (lo único que se toca)
src/lib/bot.ts             ← reglas del asistente (intenciones por palabras clave)
src/components/ChatWidget  ← simulador del bot de WhatsApp + calificación de lead
src/components/MotoSheet   ← ficha + simulador de cuotas + CTA WhatsApp
src/components/MotoCard    ← tarjeta del catálogo
src/components/MotoArt     ← ilustración SVG por categoría
