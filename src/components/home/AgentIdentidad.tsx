import { useReveal } from "@/hooks/useReveal";

export default function AgentIdentidad() {
  const leftRef = useReveal();
  const rightRef = useReveal();

  return (
    <section className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 md:gap-20 items-center">
          {/* Left: faded index + heading */}
          <div ref={leftRef} className="reveal">
            <span
              aria-hidden
              className="font-serif font-bold text-[#C4973A] leading-none select-none block mb-0"
              style={{ fontSize: "clamp(6rem, 14vw, 11rem)", opacity: 0.065 }}
            >
              01
            </span>
            <h2
              className="font-serif font-medium text-[#1C1813] leading-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", marginTop: "calc(clamp(6rem, 14vw, 11rem) * -0.55)" }}
            >
              Tu patrimonio,
              <br />
              <em className="not-italic italic font-light text-[#C4973A]">mi compromiso</em>
            </h2>
          </div>

          {/* Right: editorial copy */}
          <div ref={rightRef} className="reveal reveal-delay-2">
            <div className="flex items-center gap-3 mb-7">
              <span className="w-7 h-px bg-[#C4973A]/55" />
              <span className="font-sans text-[10px] tracking-[0.25em] uppercase text-[#C4973A]">
                Nuestra identidad
              </span>
            </div>
            <p className="font-sans font-light text-[#9A8B7A] text-lg leading-relaxed mb-6">
              En Agencia entendemos que una propiedad no es solo ladrillos y
              cemento — es el lugar donde construyes tu historia.
            </p>
            <p className="font-sans font-light text-[#9A8B7A] leading-relaxed">
              Con presencia en Monterrey y la zona norte de México, acompañamos a nuestros
              clientes con honestidad y transparencia en cada paso del camino hacia su
              hogar ideal o inversión perfecta.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
