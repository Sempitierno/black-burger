# Demo web de Black Burger

## Objetivo
Propuesta de diseño web no oficial para Black Burger. Público: clientes locales, sobre todo desde el celular. Estilo futuro: oscuro y urbano.

## Tecnología
Next.js (App Router), React, TypeScript estricto, Tailwind CSS, ESLint y Vitest (pruebas, solo desarrollo). Backend sin definir: no instalar nada relacionado.

`AGENTS.md` lo genera Next.js y se vuelve a crear solo: leerlo antes de programar y no borrarlo.

`cacheComponents` está activo en `next.config.ts`: leer la hora actual (`isOpenNow()`) o datos sin caché en un componente de servidor exige `<Suspense>` o hacerlo en el cliente.

## Estructura
- `src/app`: rutas (`/`, `/carta`, `/contacto`)
- `src/components/ui`: componentes reutilizables
- `src/components/sections`: secciones, encabezado y pie
- `src/config/business.ts`: única fuente de datos del negocio
- `src/data`: carta de ejemplo
- `src/lib`: utilidades y acceso a la carta, con sus pruebas `*.test.ts`
- `src/types`: tipos
- `public/media`: solo archivos optimizados para la web
- `material/{marca,carta,flow}`: originales del usuario, fuera de Git. No modificar ni borrar.

## Comandos
- `npm run dev`: desarrollo
- `npm run lint`: ESLint
- `npm test`: pruebas
- `npm run build`: compilación, incluye revisión de tipos
- `npm start`: sirve la compilación

## Reglas
- Diseñar primero para celular (360 px).
- HTML semántico y accesibilidad WCAG AA.
- Textos en español de Chile. Precios enteros en CLP, mostrados con `formatCLP`.
- Zona horaria del negocio: usar `isOpenNow`, nunca la hora local del dispositivo.
- No repetir datos del negocio fuera de `business.ts`. Los `TODO` de ese archivo están por confirmar.
- No inventar reseñas, precios reales ni datos del negocio. Los productos ficticios llevan `isExample: true`.
- Los componentes obtienen la carta solo mediante `src/lib/menu.ts`.
- Mantener noindex en todo el sitio y el aviso "Propuesta de diseño, sitio no oficial".
- El repositorio es público: no incluir estrategia comercial, datos privados, claves ni archivos de material/. Debe pasar a privado antes de comenzar el backend.
- No agregar dependencias sin explicar por qué.
- Imágenes y videos los genera el usuario en Google Flow.
- No avanzar de etapa sin aprobación del usuario.

## Etapas
1. Base (hecha)
2. Identidad visual
3. Portada
4. Inicio
5. Carta
6. Pedido simulado
7. Publicación privada
