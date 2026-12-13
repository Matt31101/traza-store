import Link from "next/link";
import { categories } from "@/lib/data/categories";

export default function NotFound() {
  return (
    <div className="container-x py-20 md:py-28">
      <div className="mx-auto max-w-xl text-center">
        <p className="font-display text-[120px] leading-none tracking-[-0.05em] text-line md:text-[160px]">404</p>
        <h1 className="display-lg mt-4">Esta página no existe.</h1>
        <p className="mt-4 text-sm leading-relaxed text-stone">
          Puede que el link esté roto o que la prenda ya no esté. Volvé a la tienda o elegí una categoría para seguir.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-primary">Ir al inicio</Link>
          <Link href="/tienda" className="btn btn-secondary">Ver la tienda</Link>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-x-5 gap-y-2 border-t border-line pt-6 text-xs text-stone">
          {categories.map((category) => (
            <Link key={category.slug} href={`/categoria/${category.slug}`} className="underline underline-offset-4 hover:text-ink">
              {category.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
