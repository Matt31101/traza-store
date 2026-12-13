/**
 * Loader para el export estático: antepone el basePath de GitHub Pages a los
 * archivos locales de `public`. En modo servidor Next usa su loader optimizado.
 */
export default function imageLoader({ src }: { src: string; width: number; quality?: number }) {
  if (/^(?:[a-z]+:)?\/\//i.test(src) || src.startsWith("data:")) return src;
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}`;
}
