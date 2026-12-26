import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { OpenStatus } from "@/components/ui/open-status";
import { business } from "@/config/business";

/**
 * Celular y tablet: título, hamburguesa y botones, en ese orden y sin scroll.
 * Escritorio: texto a la izquierda y hamburguesa a la derecha.
 * La imagen tiene su propia celda, así que el texto nunca la tapa.
 */
export function Hero() {
  return (
    <section aria-labelledby="portada" className="flex min-h-hero">
      <Container className="grid grid-rows-[auto_1fr_auto] gap-x-12 gap-y-3 py-4 lg:grid-cols-[auto_1fr] lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-y-8">
        <div className="lg:row-start-2">
          <h1 id="portada" className="font-title text-hero lg:max-w-[3em] lg:text-hero-wide">
            Hambre de la buena.
          </h1>
          <p className="mt-3 text-pretty lg:mt-6 lg:max-w-sm lg:text-xl">
            Hamburguesas contundentes en {business.city}. Delivery, retiro o mesa.
          </p>
        </div>

        <div className="relative min-h-44 lg:col-start-2 lg:row-span-full">
          <Image
            src="/media/hamburguesa-armada.webp"
            alt="Hamburguesa doble con queso derretido, pepinillos y cebolla morada"
            fill
            preload
            sizes="(min-width: 64rem) 40rem, 100vw"
            className="object-contain"
          />
        </div>

        <div className="grid gap-3 lg:row-start-3 lg:gap-6">
          <OpenStatus />
          <div className="flex flex-wrap gap-3">
            <Button href="/carta">Ver la carta</Button>
            <Button variant="secondary" href="/contacto">
              Cómo llegar
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
