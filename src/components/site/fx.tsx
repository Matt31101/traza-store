"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/format";
import { withBasePath } from "@/lib/config";

/**
 * Los efectos WebGL viajan en chunks aparte: no entran en el JS inicial ni en
 * mobile, donde directamente no se montan. La carga ocurre recién al acercarse
 * el bloque al viewport.
 */
const Aurora = dynamic(() => import("@/components/react-bits/Aurora/Aurora"), { ssr: false });
const DotGrid = dynamic(() => import("@/components/react-bits/DotGrid/DotGrid"), { ssr: false });
const ScrollExpand = dynamic(() => import("@/components/react-bits/ScrollExpand/ScrollExpand"), { ssr: false });

/**
 * Los efectos WebGL se montan recién cuando el bloque entra en pantalla, en
 * pantallas grandes y si la persona no pidió menos movimiento. Mientras tanto
 * queda un degradado CSS equivalente, así el diseño nunca aparece vacío.
 */
function useLazyFx(query = "(min-width: 900px) and (prefers-reduced-motion: no-preference)") {
  const ref = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    const node = ref.current;
    if (!node || !media.matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        frame = window.requestAnimationFrame(() => setEnabled(true));
        observer.disconnect();
      },
      { rootMargin: "240px 0px" },
    );
    observer.observe(node);

    const onChange = () => {
      if (!media.matches) setEnabled(false);
    };
    media.addEventListener("change", onChange);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      media.removeEventListener("change", onChange);
    };
  }, [query]);

  return { ref, enabled };
}

/** Luz ambiental que reemplaza al canvas en mobile o con movimiento reducido. */
export function AuroraBackdrop({
  className,
  style,
  variant = "sage",
}: {
  className?: string;
  style?: CSSProperties;
  variant?: "sage" | "brass";
}) {
  const { ref, enabled } = useLazyFx();

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn("fx-aurora", `fx-aurora--${variant}`, className)}
      style={style}
    >
      <span className="fx-aurora__fallback" />
      {enabled ? (
        <Aurora
          colorStops={
            variant === "brass"
              ? ["#7e7160", "#4b4741", "#a8a5a0"]
              : ["#4b4741", "#a8a5a0", "#7e7160"]
          }
          amplitude={1}
          blend={0.62}
          speed={0.55}
          height={0.62}
          scale={1.1}
          glow={0.7}
          brightness={0.9}
          layers={2}
          direction="top"
          mouseInteraction
          intro
          opacity={0.82}
          dpr={1}
          className="fx-aurora__canvas"
        />
      ) : null}
    </div>
  );
}

/** Grilla de puntos interactiva con fondo estático para mobile. */
export function DotGridBackdrop({ className }: { className?: string }) {
  const { ref, enabled } = useLazyFx();

  return (
    <div ref={ref} aria-hidden="true" className={cn("fx-dots", className)}>
      <span className="fx-dots__fallback" />
      {enabled ? (
        <DotGrid
          dotSize={2.2}
          gap={26}
          baseColor="#1a1713"
          activeColor="#a8a5a0"
          proximity={170}
          strength={0.7}
          swell={0.5}
          stretch={0.4}
          glow={0.45}
          opacity={0.7}
          fade={0.42}
          intro={false}
          clickShock={false}
          dpr={1}
          className="fx-dots__canvas"
        />
      ) : null}
    </div>
  );
}

/**
 * Bloque editorial que se expande a pantalla completa con el scroll.
 * En mobile o con movimiento reducido se muestra una foto editorial fija,
 * porque el efecto insume un viewport extra de scroll y no aporta ahí.
 */
export function CampaignExpand({
  src,
  alt,
  eyebrow,
  title,
  copy,
  children,
}: {
  src: string;
  alt: string;
  eyebrow: string;
  title: ReactNode;
  copy: string;
  children?: ReactNode;
}) {
  const [mode, setMode] = useState<"static" | "scroll">("static");

  useEffect(() => {
    const media = window.matchMedia(
      "(min-width: 900px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)",
    );
    const sync = () => setMode(media.matches ? "scroll" : "static");
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  if (mode === "static") {
    return (
      <section className="campaign campaign--static" aria-label={typeof title === "string" ? title : undefined}>
        <div className="campaign__static-media">
          <Image
            src={src}
            alt={alt}
            fill
            sizes="100vw"
            className="photo-grade object-cover"
          />
          <div className="campaign__static-scrim" />
          <div className="campaign__static-copy">
            <p className="eyebrow text-ink/75">{eyebrow}</p>
            <h2 className="display-xl mt-4 text-ink">{title}</h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/80">{copy}</p>
            {children}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="campaign" aria-label={typeof title === "string" ? title : undefined}>
      <ScrollExpand
        useWindowScroll
        src={withBasePath(src)}
        alt={alt}
        startWidth={58}
        startHeight={54}
        startRadius={22}
        endRadius={0}
        mediaZoom={1.22}
        scrollDistance={0.9}
        holdDistance={0.12}
        smoothing={0.12}
        overlayScrim={0.62}
      >
        <div className="campaign__overlay">
          <p className="eyebrow text-ink/80">{eyebrow}</p>
          <h2 className="display-lg mt-4 text-ink">{title}</h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/80">{copy}</p>
          {children}
        </div>
      </ScrollExpand>
    </section>
  );
}

/** Barra fina de progreso de lectura, debajo del header pegajoso. */
export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <span style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}
