/**
 * Modelo compartido para las guías. Cada artículo tendrá una imagen propia,
 * guardada en public/images/guias/, con una estética común creada con Google Flow.
 */
export interface Article {
  slug: string;
  title: string;
  areaSlug: string;
  summary: string;
  publishedAt: string;
  image: string;
  imageAlt: string;
  tags: string[];
  content: string[];
}

// Añade aquí artículos cuando su texto e imagen estén listos para publicar.
export const articles: Article[] = [];
