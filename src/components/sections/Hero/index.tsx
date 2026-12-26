import { Button } from "@/components/ui/button";
import { OpenStatus } from "@/components/ui/open-status";
import { business } from "@/config/business";
import styles from "./hero.module.css";
import { HeroScroll } from "./hero-scroll";

/**
 * La hamburguesa se arma mientras se avanza. Celular y tablet: título, hamburguesa
 * y botones, en ese orden. Escritorio: texto a la izquierda y hamburguesa a la derecha.
 */
export function Hero() {
  return (
    <HeroScroll
      imageAlt="Hamburguesa doble con queso derretido, pepinillos y cebolla morada"
      heading={
        <>
          <h1
            id="portada"
            data-hero-title
            className="font-title text-hero lg:max-w-[3em] lg:text-hero-wide"
          >
            Hambre de la buena.
          </h1>
          <p className={`mt-3 text-pretty lg:mt-6 lg:max-w-[26rem] lg:text-lg ${styles.text}`}>
            Hamburguesas contundentes en {business.city}. Delivery, retiro o mesa.
          </p>
        </>
      }
      footer={
        <>
          <div className={styles.text}>
            <OpenStatus />
          </div>
          <div data-hero-actions className="flex flex-wrap gap-3">
            <Button href="/carta">Ver la carta</Button>
            <Button variant="secondary" href="/contacto">
              Cómo llegar
            </Button>
          </div>
        </>
      }
    />
  );
}
