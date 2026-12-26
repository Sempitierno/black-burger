import { Sofia_Sans, Sofia_Sans_Extra_Condensed } from "next/font/google";

/** Descripciones, navegación y botones. */
const text = Sofia_Sans({ subsets: ["latin"], variable: "--font-sofia" });

/** Solo títulos, precios y etiquetas. */
const title = Sofia_Sans_Extra_Condensed({
  subsets: ["latin"],
  variable: "--font-sofia-condensed",
});

export const fontVariables = `${text.variable} ${title.variable}`;
