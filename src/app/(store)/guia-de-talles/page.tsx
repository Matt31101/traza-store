import type { Metadata } from "next";
import Link from "next/link";
import { whatsappLink, siteUrl } from "@/lib/config";
import { RulerIcon, WhatsappIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Guía de talles",
  description: "Medidas reales de remeras, buzos, denim, calzado y línea adolescentes TRAZA. Elegí bien la primera vez.",
  alternates: { canonical: siteUrl("/guia-de-talles") },
};

const tops = [
  { size: "XS", chest: "50", length: "66", sleeve: "20" },
  { size: "S", chest: "53", length: "69", sleeve: "21" },
  { size: "M", chest: "56", length: "72", sleeve: "22" },
  { size: "L", chest: "59", length: "74", sleeve: "23" },
  { size: "XL", chest: "62", length: "76", sleeve: "24" },
  { size: "XXL", chest: "65", length: "78", sleeve: "25" },
  { size: "3XL", chest: "68", length: "80", sleeve: "26" },
  { size: "4XL", chest: "71", length: "82", sleeve: "27" },
];

const pants = [
  { size: "36", waist: "72", hip: "94", inseam: "76" },
  { size: "38", waist: "76", hip: "98", inseam: "76" },
  { size: "40", waist: "80", hip: "102", inseam: "77" },
  { size: "42", waist: "84", hip: "106", inseam: "77" },
  { size: "44", waist: "88", hip: "110", inseam: "78" },
  { size: "46", waist: "92", hip: "114", inseam: "78" },
  { size: "48", waist: "96", hip: "118", inseam: "79" },
  { size: "50", waist: "100", hip: "122", inseam: "79" },
  { size: "52", waist: "104", hip: "126", inseam: "80" },
];

const teen = [
  { size: "10", age: "9-10 años", chest: "40", length: "52" },
  { size: "12", age: "11-12 años", chest: "43", length: "56" },
  { size: "14", age: "13-14 años", chest: "46", length: "60" },
  { size: "16", age: "14-15 años", chest: "49", length: "63" },
  { size: "18", age: "15-17 años", chest: "52", length: "66" },
];

const shoes = [
  { size: "38", foot: "24,0" },
  { size: "39", foot: "24,7" },
  { size: "40", foot: "25,4" },
  { size: "41", foot: "26,0" },
  { size: "42", foot: "26,7" },
  { size: "43", foot: "27,3" },
  { size: "44", foot: "28,0" },
  { size: "45", foot: "28,7" },
];

const fits = [
  { name: "Oversize", text: "Hombro caído y cuerpo amplio. Si querés un calce más ajustado, bajá un talle." },
  { name: "Boxy", text: "Más corto y más ancho. Cae recto, sin ajustar en la cintura." },
  { name: "Regular", text: "El calce clásico. Ni ajustado ni suelto. Elegí tu talle habitual." },
  { name: "Relajado", text: "Un poco más suelto que el regular, sin llegar a oversize." },
  { name: "Baggy", text: "Pierna ancha y tiro alto. Si dudás entre dos, elegí el menor." },
  { name: "Entallado", text: "Sigue la silueta del cuerpo. Tiene elastano, así que cede un poco." },
];

export default function SizeGuidePage() {
  return (
    <div className="container-x py-10 md:py-14">
      <header className="max-w-2xl">
        <p className="eyebrow text-stone">Guía de talles</p>
        <h1 className="display-xl mt-3">Medidas reales, no promesas.</h1>
        <p className="mt-4 text-sm leading-relaxed text-stone">
          Medimos cada prenda apoyada sobre la mesa, sin estirar. Las medidas están en centímetros y pueden variar ±1 cm por costura.
        </p>
      </header>

      <div className="mt-8 flex flex-wrap gap-2">
        {[
          { href: "#remeras", label: "Remeras y buzos" },
          { href: "#denim", label: "Denim y pantalones" },
          { href: "#adolescentes", label: "Adolescentes" },
          { href: "#calzado", label: "Calzado" },
          { href: "#calces", label: "Calces" },
        ].map((item) => (
          <a key={item.href} href={item.href} className="border border-line px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.08em] transition hover:border-ink">
            {item.label}
          </a>
        ))}
      </div>

      <div className="mt-10 grid gap-6 border border-line p-5 sm:grid-cols-3 md:p-6">
        {[
          { title: "Ancho de pecho", text: "Medí de axila a axila, con la prenda apoyada y sin estirar." },
          { title: "Largo total", text: "Desde el hombro hasta el ruedo inferior." },
          { title: "Cintura", text: "Medí el contorno de tu cintura natural, sin apretar." },
        ].map((item) => (
          <div key={item.title} className="flex gap-3">
            <RulerIcon className="mt-0.5 h-5 w-5 shrink-0" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.08em]">{item.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-stone">{item.text}</p>
            </div>
          </div>
        ))}
      </div>

      <Section id="remeras" title="Remeras y buzos" note="Medidas de prenda terminada. Ancho de pecho (axila a axila) y largo total.">
        <Table
          head={["Talle", "Pecho (cm)", "Largo (cm)", "Manga (cm)"]}
          rows={tops.map((row) => [row.size, row.chest, row.length, row.sleeve])}
        />
      </Section>

      <Section id="denim" title="Denim y pantalones" note="El talle del jean es la cintura en cm dividida por 2,54 y redondeada. Ej: 80 cm ≈ talle 40.">
        <Table
          head={["Talle", "Cintura (cm)", "Cadera (cm)", "Largo pierna (cm)"]}
          rows={pants.map((row) => [row.size, row.waist, row.hip, row.inseam])}
        />
      </Section>

      <Section id="adolescentes" title="Línea adolescentes" note="Talles 10 al 18. Si el pibe está entre dos, elegí el mayor: siempre se puede arremangar.">
        <Table
          head={["Talle", "Edad aprox.", "Pecho (cm)", "Largo (cm)"]}
          rows={teen.map((row) => [row.size, row.age, row.chest, row.length])}
        />
      </Section>

      <Section id="calzado" title="Calzado" note="Medí tu pie de talón a punta sobre una hoja. Si estás entre dos talles, elegí el mayor.">
        <Table
          head={["Talle", "Largo de pie (cm)"]}
          rows={shoes.map((row) => [row.size, row.foot])}
        />
      </Section>

      <Section id="calces" title="Calces" note="Cada prenda indica su calce en la ficha de producto. Esta es la referencia rápida.">
        <div className="grid gap-3 sm:grid-cols-2">
          {fits.map((fit) => (
            <div key={fit.name} className="border border-line p-4">
              <p className="font-display text-sm tracking-tight">{fit.name}</p>
              <p className="mt-1 text-xs leading-relaxed text-stone">{fit.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <div className="mt-10 flex flex-col items-start justify-between gap-5 bg-ink p-7 text-paper md:flex-row md:items-center">
        <div>
          <p className="eyebrow text-paper/75">¿Seguís con dudas?</p>
          <p className="display-sm mt-2">Decinos tu altura y contextura.</p>
          <p className="mt-2 text-sm text-paper/75">Te recomendamos el talle exacto por WhatsApp, con una persona real.</p>
        </div>
        <a href={whatsappLink("Hola TRAZA, necesito ayuda con el talle. Mido … y uso …")} target="_blank" rel="noreferrer" className="btn btn-dark shrink-0">
          <WhatsappIcon className="h-4 w-4" /> Consultar mi talle
        </a>
      </div>

      <p className="mt-6 text-xs text-stone">
        ¿Compraste y no era tu talle? El primer cambio es gratis. Ver{" "}
        <Link href="/cambios-y-devoluciones" className="underline underline-offset-4 hover:text-ink">cambios y devoluciones</Link>.
      </p>
    </div>
  );
}

function Section({ id, title, note, children }: { id: string; title: string; note: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mt-12 scroll-mt-24">
      <h2 className="display-sm">{title}</h2>
      <p className="mt-2 max-w-2xl text-xs leading-relaxed text-stone">{note}</p>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[420px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-ink text-left">
            {head.map((cell) => (
              <th key={cell} className="py-2.5 pr-4 text-[10px] font-semibold uppercase tracking-[0.1em]">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-b border-line">
              {row.map((cell, index) => (
                <td key={index} className={index === 0 ? "py-2.5 pr-4 font-medium" : "py-2.5 pr-4 text-stone"}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
