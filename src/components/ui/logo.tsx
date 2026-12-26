import Image from "next/image";
import { business } from "@/config/business";

/** El archivo actual es de baja resolución: no se muestra a más de 220 px. */
const MAX_WIDTH = 220;

interface LogoProps {
  width: number;
  /** Vacío cuando el nombre ya aparece en texto al lado. */
  alt?: string;
}

export function Logo({ width, alt = `Logo de ${business.name}` }: LogoProps) {
  const { src, width: fileWidth, height: fileHeight } = business.logo;
  const shownWidth = Math.min(width, MAX_WIDTH);

  return (
    <Image
      src={src}
      alt={alt}
      width={shownWidth}
      height={Math.round((shownWidth * fileHeight) / fileWidth)}
      loading="eager"
      className="flex-none"
    />
  );
}
