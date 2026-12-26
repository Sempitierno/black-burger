import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { OpenStatus, OpenStatusView } from "@/components/ui/open-status";
import { ProductCard } from "@/components/ui/product-card";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";
import { getProducts } from "@/lib/menu";

export const metadata: Metadata = { title: "Guía de estilo" };

// Los valores se definen en globals.css. Aquí solo se muestran.
const colors = [
  { swatch: "bg-canvas", token: "canvas", hex: "#000000", use: "Fondo, y texto sobre blanco" },
  { swatch: "bg-surface", token: "surface", hex: "#1C1C1C", use: "Tarjetas" },
  { swatch: "bg-line", token: "line", hex: "#4A4A4A", use: "Separadores y deshabilitado" },
  { swatch: "bg-muted", token: "muted", hex: "#B8B8B8", use: "Texto secundario" },
  { swatch: "bg-ink-soft", token: "ink-soft", hex: "#DEDEDE", use: "Botón principal al pasar el cursor" },
  { swatch: "bg-ink", token: "ink", hex: "#FFFFFF", use: "Texto y botón principal" },
];

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="mt-section">
      <SectionTitle id={id}>{title}</SectionTitle>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default async function StyleGuidePage() {
  const products = await getProducts();

  return (
    <Container className="pt-10 md:pt-16">
      <SectionTitle as="h1">Filo, guía de estilo</SectionTitle>
      <p className="mt-4 max-w-prose text-lg text-muted">
        Blanco y negro cortados a cuchillo. El único color del sitio es la comida.
      </p>

      <Section id="colores" title="Colores">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {colors.map((color) => (
            <li key={color.token} className="flex items-center gap-4">
              <span className={`size-16 flex-none border-2 border-line ${color.swatch}`} aria-hidden="true" />
              <span>
                <strong>{color.token}</strong> {color.hex}
                <br />
                <span className="text-muted">{color.use}</span>
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="tipografia" title="Tipografía">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <p className="pt-3 font-title text-display">Ñam, qué rico</p>
            <p className="mt-4 text-muted">
              Sofia Sans Extra Condensed: solo títulos, precios y etiquetas.
            </p>
          </div>
          <div>
            <p className="max-w-prose text-lg">
              ¿Con hambre? Pasa, siéntate y elige con calma. Y si hoy no quieres salir de la casa,
              también está bien.
            </p>
            <p className="mt-4 text-muted">
              Sofia Sans: descripciones, navegación y botones. Siempre de 16 px o más.
            </p>
          </div>
        </div>
      </Section>

      <Section id="botones" title="Botones">
        <p className="mb-6 max-w-prose text-muted">
          Un solo botón principal por pantalla. Los demás llevan solo borde. El corte es exclusivo
          del principal.
        </p>
        <div className="flex flex-wrap gap-4">
          <Button href="/carta">Ver la carta</Button>
          <Button variant="secondary" href="/contacto">
            Cómo llegar
          </Button>
          <Button disabled>Principal deshabilitado</Button>
          <Button variant="secondary" disabled>
            Secundario deshabilitado
          </Button>
        </div>
      </Section>

      <Section id="etiquetas" title="Etiquetas">
        <div className="flex flex-wrap gap-4">
          <Badge variant="solid">Etiqueta sólida</Badge>
          <Badge>Etiqueta con borde</Badge>
        </div>
      </Section>

      <Section id="tarjetas" title="Tarjetas de producto">
        <p className="mb-6 max-w-prose text-muted">
          Sin foto, el nombre y el precio son la imagen. La esquina cortada marca solo un producto
          destacado.
        </p>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <ProductCard product={products[0]} featured />
          <ProductCard product={products[1]} />
        </div>
      </Section>

      <Section id="estado" title="Abierto o cerrado">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="mb-3 font-bold">En este momento</h3>
            <OpenStatus />
          </div>
          <div>
            <h3 className="mb-3 font-bold">Muestra: abierto</h3>
            <OpenStatusView isOpen />
          </div>
          <div>
            <h3 className="mb-3 font-bold">Muestra: cerrado</h3>
            <OpenStatusView isOpen={false} />
          </div>
        </div>
      </Section>

      <Section id="logo" title="Logo">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <Logo width={220} />
          <p className="max-w-prose text-muted">
            Sobre negro y a 220 px de ancho como máximo. En tamaños pequeños va siempre junto al
            nombre en texto. No se redibuja, recorta ni recolorea.
          </p>
        </div>
      </Section>

      <Section id="calidez" title="Fotos y textos">
        <dl className="grid gap-8 md:grid-cols-2">
          <div>
            <dt className="mb-2 font-title text-card">Fotos</dt>
            <dd className="max-w-prose text-muted">
              Producto a todo color sobre negro puro, con luz cálida desde un costado. Sin mesas ni
              decorado. El corte a 37° nunca pasa sobre la comida.
            </dd>
          </div>
          <div>
            <dt className="mb-2 font-title text-card">Textos</dt>
            <dd className="max-w-prose text-muted">
              Cercanos y de tú, en español de Chile. Frases cortas, sin exagerar ni prometer lo que
              el local no ha confirmado.
            </dd>
          </div>
        </dl>
      </Section>
    </Container>
  );
}
