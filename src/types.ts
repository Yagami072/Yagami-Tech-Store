export interface ProductVariant {
  tamaño: string;
  sku: string;
  precio_actual: string;
  precio_original: string;
  peso: string;
}

export interface Product {
  id: string;
  title: string;
  sku: string;
  price: string;
  images: string[];
  isExternal?: boolean;
  categoria?: string;
  marca?: string;
  etiquetas?: string[];
  body_html?: string;
  variantes?: ProductVariant[];
  handle?: string;
  compare_at_price?: string | number;
  Fecha_Creacion?: string;
}

export interface QuoteItem {
  id: string; // unique ID for product + variant combo
  productId: string;
  title: string;
  variantTitle?: string;
  sku: string;
  price: number;
  image?: string;
  quantity: number;
}
