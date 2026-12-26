"use client";

import { getImageProps } from "next/image";
import {
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { Container } from "@/components/ui/container";
import styles from "./hero.module.css";
import versions from "./sequence.json";
import { getHeroState, getLayout, getLoadOrder, type HeroLayout } from "./timeline";

const MEDIA = "/media/portada";
const ANIMATED_QUERY = "(scripting: enabled) and (prefers-reduced-motion: no-preference)";
const DESKTOP_QUERY = "(min-width: 64rem)";
const PARALLEL_DOWNLOADS = 6;
/** Separación entre la hamburguesa ampliada y el título o los botones. */
const GAP = 12;

type Version = keyof typeof versions;
const frameUrl = (version: Version, index: number) =>
  `${MEDIA}/${version}/${String(index).padStart(3, "0")}.webp`;

const { props: photo } = getImageProps({
  src: `${MEDIA}/armada.webp`,
  alt: "",
  width: 1440,
  height: 1440,
  sizes: "(min-width: 64rem) 48rem, 130vw",
});

/* ---------- ¿Corresponde animar? ---------- */

function subscribe(onChange: () => void) {
  const query = window.matchMedia(ANIMATED_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
function canAnimate() {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
  return window.matchMedia(ANIMATED_QUERY).matches && !connection?.saveData;
}
// En el HTML estático lo resuelven las media queries del CSS y de <picture>.
const canAnimateOnServer = () => true;

/* ---------- Carga ---------- */

async function loadFrame(url: string, signal: AbortSignal): Promise<ImageBitmap> {
  const attempt = async () => {
    const response = await fetch(url, { signal, priority: "low" });
    if (!response.ok) throw new Error(`${response.status} ${url}`);
    return createImageBitmap(await response.blob());
  };
  try {
    return await attempt();
  } catch (error) {
    if (signal.aborted) throw error;
    return attempt();
  }
}

/** Espera a que la página termine de cargar, para no competir con textos y fuentes. */
function afterLoad(signal: AbortSignal, callback: () => void) {
  if (document.readyState === "complete") callback();
  else window.addEventListener("load", callback, { once: true, signal });
}

/* ---------- Componente ---------- */

interface HeroScrollProps {
  /** Debe contener [data-hero-title]. */
  heading: ReactNode;
  /** Debe contener [data-hero-actions]. */
  footer: ReactNode;
  imageAlt: string;
}

export function HeroScroll({ heading, footer, imageAlt }: HeroScrollProps) {
  const trackRef = useRef<HTMLElement>(null);
  const pinnedRef = useRef<HTMLDivElement>(null);
  const cellRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);
  const photoDecoded = useRef(false);
  const scrollFix = useRef<number | null>(null);

  const allowed = useSyncExternalStore(subscribe, canAnimate, canAnimateOnServer);
  const [failed, setFailed] = useState(false);
  const [framesReady, setFramesReady] = useState(false);
  const animated = allowed && !failed;

  // Si la animación se cancela a mitad de camino, la página se acorta sin que se note.
  useLayoutEffect(() => {
    if (scrollFix.current === null) return;
    window.scrollTo({ top: scrollFix.current, behavior: "instant" });
    scrollFix.current = null;
  }, [animated]);

  useEffect(() => {
    // Al hidratar, el primer render siempre supone que se puede animar.
    if (!canAnimate()) return;
    const track = trackRef.current;
    const pinned = pinnedRef.current;
    const cell = cellRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: false });
    if (!animated || !track || !pinned || !cell || !stage || !canvas || !context) return;

    const desktop = window.matchMedia(DESKTOP_QUERY);
    const version: Version = desktop.matches ? "escritorio" : "celular";
    const count = versions[version].frames;
    const frames = new Array<ImageBitmap | undefined>(count);
    const abort = new AbortController();
    const { signal } = abort;

    let layout: HeroLayout;
    let scrollStart = 0;
    let travel = 1;
    let drawn = -1;
    let pending = 0;

    const cancel = () => {
      if (signal.aborted) return;
      abort.abort();
      if (window.scrollY > scrollStart) {
        scrollFix.current = Math.max(scrollStart, window.scrollY - travel);
      }
      setFailed(true);
    };

    const draw = (index: number) => {
      // El cuadro cargado más cercano.
      let nearest = -1;
      for (let d = 0; d < count && nearest < 0; d++) {
        if (frames[index - d]) nearest = index - d;
        else if (frames[index + d]) nearest = index + d;
      }
      const frame = frames[nearest];
      if (!frame || nearest === drawn) return;
      context.drawImage(frame, 0, 0);
      canvas.style.visibility = "visible";
      drawn = nearest;
    };

    const render = () => {
      pending = 0;
      const progress = (window.scrollY - scrollStart) / travel;
      // Hasta tener los extremos no se avanza: los textos no deben volver con la
      // hamburguesa todavía separada.
      const ready = frames[0] && frames[count - 1];
      const state = getHeroState(ready ? progress : Math.min(progress, 0.06), layout);

      if (ready) draw(Math.round(state.sequence * (count - 1)));
      stage.style.transform = `translate3d(0, ${state.y.toFixed(2)}px, 0) scale(${state.scale.toFixed(4)})`;
      track.style.setProperty("--hero-text", state.text.toFixed(3));
      if (photoDecoded.current && photoRef.current) {
        photoRef.current.style.opacity = state.photo.toFixed(3);
      }
    };
    const schedule = () => {
      pending ||= requestAnimationFrame(render);
    };

    const measure = () => {
      const header = parseFloat(getComputedStyle(pinned).top);
      // Si el contenido no cabe en la pantalla, fijarlo escondería los botones.
      if (pinned.offsetHeight > parseFloat(getComputedStyle(pinned).minHeight) + 1) {
        cancel();
        return;
      }
      scrollStart = track.getBoundingClientRect().top + window.scrollY - header;
      travel = Math.max(1, track.offsetHeight - pinned.offsetHeight);

      const box = cell.getBoundingClientRect();
      const title = track.querySelector("[data-hero-title]")?.getBoundingClientRect();
      const actions = track.querySelector("[data-hero-actions]")?.getBoundingClientRect();
      layout = getLayout(
        { width: box.width, height: box.height, center: box.top + box.height / 2 },
        desktop.matches || !title || !actions
          ? null
          : { top: title.bottom + GAP, bottom: actions.top - GAP },
      );
      schedule();
    };

    const load = async () => {
      const queue = getLoadOrder(count);
      const worker = async () => {
        for (let index = queue.shift(); index !== undefined; index = queue.shift()) {
          const frame = await loadFrame(frameUrl(version, index), signal);
          if (signal.aborted) return frame.close();
          frames[index] = frame;
          schedule();
        }
      };
      try {
        await Promise.all(Array.from({ length: PARALLEL_DOWNLOADS }, worker));
        if (!signal.aborted) setFramesReady(true);
      } catch {
        cancel();
      }
    };

    canvas.width = canvas.height = versions[version].size;
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(pinned);
    observer.observe(cell);
    window.addEventListener("scroll", schedule, { passive: true, signal });
    // La foto final llega después de los cuadros y puede encontrar la página ya avanzada.
    stage.addEventListener("hero-photo", schedule, { signal });
    afterLoad(signal, load);

    return () => {
      abort.abort();
      observer.disconnect();
      cancelAnimationFrame(pending);
      frames.forEach((frame) => frame?.close());
      stage.style.transform = "";
      canvas.style.visibility = "hidden";
      track.style.removeProperty("--hero-text");
    };
  }, [animated]);

  // Decodifica la foto antes de mostrarla, para que el cierre no dé un tirón.
  useEffect(() => {
    const image = photoRef.current;
    if (!animated || !framesReady || !image) return;
    let active = true;
    image
      .decode()
      .then(() => {
        if (!active) return;
        photoDecoded.current = true;
        stageRef.current?.dispatchEvent(new Event("hero-photo"));
      })
      .catch(() => {}); // sin foto, queda el último cuadro
    return () => {
      active = false;
      photoDecoded.current = false;
    };
  }, [animated, framesReady]);

  return (
    <section
      ref={trackRef}
      data-hero
      data-mode={animated ? "animated" : "static"}
      aria-labelledby="portada"
      className={styles.track}
    >
      <div ref={pinnedRef} className={`flex min-h-hero ${styles.pinned}`}>
        <Container className="grid grid-rows-[auto_1fr_auto] gap-x-12 gap-y-3 py-4 lg:grid-cols-[auto_1fr] lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-y-0">
          <div className="relative z-10 lg:row-start-2">{heading}</div>

          <div
            ref={cellRef}
            className={`relative min-h-28 lg:col-start-2 lg:row-span-full ${styles.cell}`}
          >
            <div ref={stageRef} className={styles.stage}>
              <picture>
                {animated && (
                  <>
                    <source
                      media={`${ANIMATED_QUERY} and ${DESKTOP_QUERY}`}
                      srcSet={frameUrl("escritorio", 0)}
                    />
                    <source media={ANIMATED_QUERY} srcSet={frameUrl("celular", 0)} />
                  </>
                )}
                <img
                  {...photo}
                  alt={imageAlt}
                  loading="eager"
                  fetchPriority="high"
                  className={styles.layer}
                />
              </picture>
              <canvas
                ref={canvasRef}
                aria-hidden="true"
                className={styles.layer}
                style={{ visibility: "hidden" }}
              />
              {animated && framesReady && (
                <picture>
                  <img
                    {...photo}
                    ref={photoRef}
                    alt=""
                    className={styles.layer}
                    style={{ ...photo.style, opacity: 0, willChange: "opacity" }}
                  />
                </picture>
              )}
            </div>
          </div>

          <div className="relative z-10 grid gap-3 lg:row-start-3 lg:mt-6 lg:gap-6">{footer}</div>
        </Container>
      </div>
    </section>
  );
}
