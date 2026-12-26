# Demo web de Black Burger

## Objetivo
Propuesta de diseño web no oficial para Black Burger. Público: clientes locales, sobre todo desde el celular. Estilo: oscuro y urbano (dirección Filo).

## Tecnología
Next.js (App Router), React, TypeScript estricto, Tailwind CSS, ESLint y Vitest (pruebas, solo desarrollo). Backend sin definir: no instalar nada relacionado.

`AGENTS.md` lo genera Next.js y se vuelve a crear solo: leerlo antes de programar y no borrarlo.

`cacheComponents` está activo en `next.config.ts`: leer la hora actual (`isOpenNow()`) o datos sin caché en un componente de servidor exige `<Suspense>` o hacerlo en el cliente.

## Estructura
- `src/app`: rutas (`/`, `/carta`, `/contacto`) y `/estilos`, la guía visual
- `src/components/ui`: componentes reutilizables
- `src/components/sections`: secciones, encabezado y pie
- `src/config/business.ts`: única fuente de datos del negocio
- `src/data`: carta de ejemplo
- `src/lib`: utilidades y acceso a la carta, con sus pruebas `*.test.ts`
- `src/types`: tipos
- `scripts`: procesos que se ejecutan a mano
- `public/media`: solo archivos optimizados para la web
- `material/{marca,carta,flow}`: originales del usuario, fuera de Git. No modificar ni borrar.

## Comandos
- `npm run dev`: desarrollo
- `npm run lint`: ESLint
- `npm test`: pruebas
- `npm run build`: compilación, incluye revisión de tipos
- `npm start`: sirve la compilación
- `npm run hero:frames`: regenera la secuencia de la portada desde `material/flow`

## Reglas
- Diseñar primero para celular (360 px).
- HTML semántico y accesibilidad WCAG AA.
- Textos en español de Chile. Precios enteros en CLP, mostrados con `formatCLP`.
- Feriados y horarios excepcionales van en `specialDates` de `business.ts`. No inventar fechas.
- Zona horaria del negocio: usar `isOpenNow`, nunca la hora local del dispositivo.
- No repetir datos del negocio fuera de `business.ts`. Los `TODO` de ese archivo están por confirmar.
- No inventar reseñas, precios reales ni datos del negocio. Los productos ficticios llevan `isExample: true`.
- Los componentes obtienen la carta solo mediante `src/lib/menu.ts`.
- Mantener noindex en todo el sitio y el aviso "Propuesta de diseño, sitio no oficial".
- El repositorio es público: no incluir estrategia comercial, datos privados, claves ni archivos de material/. Debe pasar a privado antes de comenzar el backend.
- No agregar dependencias sin explicar por qué.
- Imágenes y videos los genera el usuario en Google Flow. No se usan como fotos de productos.
- No avanzar de etapa sin aprobación del usuario.

## Identidad visual: Filo
Concepto: blanco y negro cortados a cuchillo; el único color del sitio es la comida. Muestra viva en `/estilos`.

- **Variables:** todo se define en `src/app/globals.css`. Los colores, radios y sombras por defecto de Tailwind están anulados: usar solo `canvas`, `surface`, `line`, `muted`, `ink-soft` e `ink`. Sin color de acento, sombras ni esquinas redondeadas.
- **Calidez:** viene de fotos con luz cálida sobre negro puro y de textos cercanos, de tú y en español de Chile.
- **Tipografía:** `font-title` (Sofia Sans Extra Condensed) solo en títulos, precios y etiquetas. Lo demás en Sofia Sans, de 16 px o más.
- **Corte a 37° (3:4):** es el ángulo de los cuchillos del logo. Solo en separadores (`CutDivider`), botón principal y tarjeta destacada (`featured`). Se aplica a fondos, nunca a texto ni comida.
- **Botones:** un solo `primary` por pantalla; el resto, `secondary`.
- **Tarjeta sin foto:** `ProductCard` es tipográfica. No usar imágenes de relleno. La versión con foto se diseña cuando existan las fotos.
- **`OpenStatus`:** calcula el estado solo en el navegador y lo actualiza cada 15 segundos. El HTML estático dice "Revisando horario". Indica que el horario es referencial mientras `detailsConfirmed` sea `false`.
- **Logo:** usar siempre `Logo` (máximo 220 px), sin redibujar, recortar ni recolorear. Para reemplazarlo: cambiar ruta y medidas en `business.ts`, y regenerar `src/app/icon.png` y `src/app/apple-icon.png`.
- **Portada:** `src/components/sections/Hero`. La hamburguesa se arma con el scroll, en un canvas fijo durante 2 pantallas en celular y 2,5 en escritorio.
  - Los momentos (textos, tamaño, secuencia, cierre) se definen en `timeline.ts`. No se altera la velocidad del scroll.
  - Los cuadros salen de `material/flow` con `npm run hero:frames` (requiere ffmpeg). No editar a mano `public/media/portada` ni `sequence.json`. Límites: celular 60 cuadros y 2,5 MB; escritorio 100 cuadros y 6 MB.
  - Queda fija, con la foto armada, si hay movimiento reducido, ahorro de datos, error de carga, no hay JavaScript o el contenido no cabe en la pantalla. Todo cambio debe probarse también en ese modo.
  - Título y botones siempre visibles. Si la hamburguesa separada no cabe, la frase y `OpenStatus` se ocultan solo con `opacity`, para seguir disponibles en lectores de pantalla.
  - En `/` el encabezado queda fijo.

## Etapas
1. Base (hecha)
2. Identidad visual (hecha)
3. Portada
4. Inicio
5. Carta
6. Pedido simulado
7. Publicación privada
