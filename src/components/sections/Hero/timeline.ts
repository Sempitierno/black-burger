/** Tamaños del cuadro de la imagen, en píxeles, según el espacio disponible. */
export interface HeroLayout {
  /** Separada, en el espacio entre los textos. */
  start: number;
  /** Separada, usando también el espacio de los textos ocultos. */
  open: number;
  /** Armada, de vuelta en el espacio entre los textos. */
  end: number;
  /** Desplazamiento vertical para centrarla en el espacio ampliado. */
  shift: number;
  /** true si la frase y el horario deben ocultarse durante el armado. */
  hidesText: boolean;
}

export interface HeroState {
  /** Avance de la secuencia, de 0 a 1. */
  sequence: number;
  scale: number;
  y: number;
  text: number;
  photo: number;
}

/** Parte del cuadro que ocupa la hamburguesa, con un pequeño margen. */
const FILL = { width: 0.74, separated: 0.9, assembled: 0.64 };

/** Si separada cabe al 85 % de su tamaño posible, los textos quedan fijos. */
const FITS = 0.85;

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const range = (from: number, to: number, value: number) => clamp((value - from) / (to - from));
const ease = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export function getLayout(
  cell: { width: number; height: number; center: number },
  /** Espacio entre título y botones. null en escritorio, donde nada se oculta. */
  gap: { top: number; bottom: number } | null,
): HeroLayout {
  const byWidth = cell.width / FILL.width;
  const start = Math.min(cell.height / FILL.separated, byWidth);
  const fixed = { start, open: start, end: start, shift: 0, hidesText: false };
  if (!gap) return fixed;

  const open = Math.min((gap.bottom - gap.top) / FILL.separated, byWidth);
  if (start >= open * FITS) return fixed;

  return {
    start,
    open,
    end: Math.min(cell.height / FILL.assembled, byWidth),
    shift: (gap.top + gap.bottom) / 2 - cell.center,
    hidesText: true,
  };
}

/** Estado de la portada para un avance de 0 a 1. Depende solo del avance: es igual hacia atrás. */
export function getHeroState(progress: number, layout: HeroLayout): HeroState {
  const p = clamp(progress);
  const grow = ease(range(0.04, 0.16, p));
  const shrink = ease(range(0.6, 0.78, p));

  return {
    sequence: range(0.06, 0.76, p),
    scale: mix(mix(layout.start, layout.open, grow), layout.end, shrink) / layout.start,
    y: layout.shift * grow * (1 - shrink),
    text: layout.hidesText ? Math.max(1 - range(0, 0.1, p), range(0.8, 0.87, p)) : 1,
    // Desde 0.87 hasta 1 queda la hamburguesa armada, con todos los textos.
    photo: ease(range(0.77, 0.83, p)),
  };
}

/** Orden de carga: primero los extremos y luego mitades, para poder avanzar cuanto antes. */
export function getLoadOrder(count: number): number[] {
  const order = new Set([count - 1, 0]);
  for (let step = count / 2; order.size < count; step /= 2) {
    for (let i = step; i < count; i += step) order.add(Math.floor(i));
    if (step < 1) break;
  }
  return [...order];
}
