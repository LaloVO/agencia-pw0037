import { useEffect, useRef, useState } from "react";

const servicios = [
  {
    numero: "01",
    titulo: "Compra de Inmuebles",
    descripcion:
      "Te ayudamos a encontrar la propiedad perfecta según tu presupuesto, ubicación y estilo de vida. Negociamos por ti en cada detalle.",
  },
  {
    numero: "02",
    titulo: "Venta de Propiedades",
    descripcion:
      "Maximizamos el valor de tu propiedad con estrategias de marketing digital y una red sólida de compradores calificados.",
  },
  {
    numero: "03",
    titulo: "Terrenos e Inversión",
    descripcion:
      "Identificamos las mejores oportunidades en terrenos, fraccionamientos y desarrollos en zonas de alto crecimiento como San Antonio de las Alazanas.",
  },
];

export default function AgentServicios() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [globalProgress, setGlobalProgress] = useState(0); // 0–1 through the full section

  useEffect(() => {
    const onScroll = () => {
      const el = wrapperRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const scrolled = Math.max(0, -rect.top);
      const ratio = Math.min(1, scrolled / scrollable);
      setGlobalProgress(ratio);

      const scaled = ratio * servicios.length;
      const idx = Math.min(servicios.length - 1, Math.floor(scaled));
      setActiveIdx(idx);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    /* Scroll canvas — each service gets 100vh of scroll room */
    <div
      ref={wrapperRef}
      style={{ height: `${servicios.length * 100 + 30}vh` }}
      className="relative"
    >
      {/* ── Sticky viewport ────────────────────────────────────────── */}
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center px-6 py-20">

        {/* Section label — always visible */}
        <div className="absolute top-24 left-6 right-6 max-w-6xl mx-auto flex items-center gap-4 pointer-events-none">
          <span
            aria-hidden
            className="font-serif font-bold text-[#C4973A] leading-none select-none"
            style={{ fontSize: "clamp(3.5rem, 7vw, 6rem)", opacity: 0.065 }}
          >
            02
          </span>
          <div style={{ marginLeft: "calc(clamp(3.5rem, 7vw, 6rem) * -0.3)" }}>
            <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-[#C4973A]">
              Lo que hacemos
            </p>
            <h2 className="font-serif text-2xl md:text-3xl font-medium text-[#1C1813]">
              Nuestros servicios
            </h2>
          </div>
        </div>

        {/* ── Main transition area ─────────────────────────────────── */}
        <div className="max-w-6xl mx-auto w-full grid md:grid-cols-[200px_1fr] lg:grid-cols-[260px_1fr] gap-8 md:gap-16 items-center">

          {/* Left: giant animated number */}
          <div className="relative h-32 md:h-56 flex items-center justify-start md:justify-center">
            {servicios.map((s, i) => {
              const isActive = i === activeIdx;
              const isPast = i < activeIdx;
              return (
                <span
                  key={s.numero}
                  aria-hidden
                  className="absolute font-serif font-bold text-[#C4973A] leading-none select-none"
                  style={{
                    fontSize: "clamp(5rem, 14vw, 11rem)",
                    opacity: isActive ? 0.13 : 0.025,
                    transform: isActive
                      ? "translateY(0) scale(1)"
                      : isPast
                      ? "translateY(-24px) scale(0.92)"
                      : "translateY(28px) scale(0.92)",
                    transition: "opacity 0.65s cubic-bezier(0.16,1,0.3,1), transform 0.65s cubic-bezier(0.16,1,0.3,1)",
                  }}
                >
                  {s.numero}
                </span>
              );
            })}
          </div>

          {/* Right: service content */}
          <div className="relative overflow-hidden" style={{ minHeight: "clamp(180px, 35vh, 320px)" }}>
            {servicios.map((s, i) => {
              const isActive = i === activeIdx;
              const isPast = i < activeIdx;
              return (
                <div
                  key={s.numero}
                  className="absolute inset-0 flex flex-col justify-center"
                  style={{
                    opacity: isActive ? 1 : 0,
                    transform: isActive
                      ? "translateY(0)"
                      : isPast
                      ? "translateY(-20px)"
                      : "translateY(28px)",
                    transition:
                      "opacity 0.65s cubic-bezier(0.16,1,0.3,1), transform 0.65s cubic-bezier(0.16,1,0.3,1)",
                    pointerEvents: isActive ? "auto" : "none",
                  }}
                >
                  {/* Micro label */}
                  <div className="flex items-center gap-2.5 mb-5">
                    <span
                      className="h-px bg-[#C4973A]"
                      style={{
                        width: isActive ? "28px" : "0px",
                        transition: "width 0.5s cubic-bezier(0.16,1,0.3,1) 0.2s",
                        opacity: 0.6,
                      }}
                    />
                    <span className="font-sans text-[10px] tracking-[0.25em] uppercase text-[#C4973A]">
                      Servicio {s.numero}
                    </span>
                  </div>

                  <h3
                    className="font-serif font-medium text-[#1C1813] leading-tight mb-5"
                    style={{ fontSize: "clamp(1.8rem, 4vw, 3.2rem)" }}
                  >
                    {s.titulo}
                  </h3>

                  <p
                    className="font-sans font-light text-[#9A8B7A] leading-relaxed max-w-lg"
                    style={{ fontSize: "clamp(0.9rem, 1.5vw, 1.1rem)" }}
                  >
                    {s.descripcion}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Progress strip ───────────────────────────────────────── */}
        <div className="absolute bottom-10 left-6 right-6 max-w-6xl mx-auto flex items-center gap-6">
          {/* Dots */}
          <div className="flex items-center gap-3">
            {servicios.map((_, i) => (
              <div
                key={i}
                className="rounded-full transition-all duration-500"
                style={{
                  width: i === activeIdx ? "28px" : "6px",
                  height: "6px",
                  background:
                    i === activeIdx
                      ? "#C4973A"
                      : i < activeIdx
                      ? "rgba(196,151,58,0.45)"
                      : "rgba(196,151,58,0.18)",
                }}
              />
            ))}
          </div>

          {/* Thin progress bar */}
          <div className="flex-1 h-px bg-[#C4973A]/12 relative overflow-hidden rounded-full">
            <div
              className="absolute inset-y-0 left-0 bg-[#C4973A]/50 rounded-full"
              style={{
                width: `${globalProgress * 100}%`,
                transition: "width 0.1s linear",
              }}
            />
          </div>

          {/* Service name micro */}
          <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#C4973A]/60 hidden sm:block whitespace-nowrap">
            {servicios[activeIdx]?.titulo}
          </span>
        </div>

        {/* Side index pills — desktop */}
        <div className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 flex-col gap-3">
          {servicios.map((s, i) => (
            <div
              key={i}
              className="flex items-center gap-2 transition-all duration-400"
              style={{ opacity: i === activeIdx ? 1 : 0.28 }}
            >
              <span className="font-sans text-[10px] font-light text-[#9A8B7A]">{s.numero}</span>
              <div
                className="rounded-full bg-[#C4973A] transition-all duration-500"
                style={{
                  width: "6px",
                  height: i === activeIdx ? "24px" : "6px",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
