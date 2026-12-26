export type OrderMode = "delivery" | "retiro" | "mesa";

export interface Category {
  id: string;
  name: string;
}

export interface ProductOption {
  id: string;
  name: string;
  /** Recargo en CLP, entero. 0 si no tiene costo. */
  extraPrice: number;
}

export interface Product {
  id: string;
  categoryId: Category["id"];
  name: string;
  description: string;
  /** Precio en CLP, entero y sin decimales. */
  price: number;
  options: ProductOption[];
  /** true mientras el producto sea ficticio. */
  isExample: boolean;
}

export interface CartItem {
  productId: Product["id"];
  quantity: number;
  optionIds: ProductOption["id"][];
}

/** 0 = domingo … 6 = sábado, igual que Date.getDay(). */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface OpeningHours {
  label: string;
  days: Weekday[];
  /** Hora local "HH:mm". */
  opens: string;
  /** Hora local "HH:mm". Si es menor o igual que `opens`, cierra al día siguiente. */
  closes: string;
}

/** Reemplaza por completo el horario habitual de ese día. */
export type SpecialDate = {
  /** Fecha local "AAAA-MM-DD". */
  date: string;
} & (
  | { closed: true }
  | { closed?: false; opens: OpeningHours["opens"]; closes: OpeningHours["closes"] }
);
