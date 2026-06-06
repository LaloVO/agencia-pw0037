import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import { useProperties } from "@/hooks/useProperties";
import PropertyCard from "@/components/PropertyCard";
import { useReveal, useRevealGroup } from "@/hooks/useReveal";

export default function AgentPropiedades() {
  const { properties, isLoading } = useProperties({ limit: 6 });
  const headerRef = useReveal();
  const gridRef = useRevealGroup(6);

  return (
    <section className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div
          ref={headerRef}
          className="reveal flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16"
        >
          <div className="flex items-center gap-3">
            <span
              aria-hidden
              className="font-serif font-bold text-[#C4973A] leading-none select-none shrink-0"
              style={{ fontSize: "clamp(5rem, 12vw, 9.5rem)", opacity: 0.065 }}
            >
              03
            </span>
            <div style={{ marginLeft: "calc(clamp(5rem, 12vw, 9.5rem) * -0.35)" }}>
              <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-[#C4973A] mb-1">
                Portfolio
              </p>
              <h2 className="font-serif text-3xl md:text-4xl font-medium text-[#1C1813]">
                Propiedades disponibles
              </h2>
            </div>
          </div>
          <Link
            to="/propiedades"
            className="shrink-0 font-sans text-sm font-light text-[#C4973A] border-b border-[#C4973A]/35 pb-0.5 hover:border-[#C4973A] transition-colors self-start md:self-auto"
          >
            Ver todas →
          </Link>
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="h-80 rounded-3xl bg-white/25 backdrop-blur-sm animate-pulse"
              />
            ))}
          </div>
        ) : properties.length > 0 ? (
          <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((p, i) => (
              <div key={p.id} className={`reveal reveal-delay-${(i % 3) + 1}`}>
                <PropertyCard property={p} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <MapPin className="w-7 h-7 text-[#C4973A]/35 mx-auto mb-4" />
            <p className="font-sans font-light text-[#9A8B7A] text-sm">
              Propiedades próximamente disponibles
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
