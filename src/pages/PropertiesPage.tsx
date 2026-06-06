import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Map } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PropertyCard from "@/components/PropertyCard";
import { useProperties } from "@/hooks/useProperties";

const TIPO_OPTIONS = [
  { value: "", label: "Todos" },
  { value: "casa", label: "Casa" },
  { value: "departamento", label: "Departamento" },
  { value: "terreno", label: "Terreno" },
  { value: "local", label: "Local" },
];

const ACCION_OPTIONS = [
  { value: undefined, label: "Venta y Renta" },
  { value: 1, label: "Venta" },
  { value: 2, label: "Renta" },
];

export default function PropertiesPage() {
  const [tipo, setTipo] = useState("");
  const [accion, setAccion] = useState<number | undefined>(undefined);

  const { properties, isLoading } = useProperties({
    limit: 50,
    tipo: tipo || undefined,
    id_tipo_accion: accion,
  });

  return (
    <>
      <Helmet>
        <title>Propiedades — Agencia</title>
        <meta name="description" content="Explora todas las propiedades disponibles de Agencia." />
      </Helmet>

      <div className="min-h-screen bg-[#F6EFE3]">
        <Navbar />

        <main className="pt-28 pb-20 px-6">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
              <div>
                <p className="font-sans text-xs tracking-[0.25em] uppercase text-[#C4973A] mb-2">
                  Portfolio
                </p>
                <h1 className="font-serif text-4xl md:text-5xl font-medium text-[#1C1813]">
                  Propiedades
                </h1>
              </div>
              <Link
                to="/mapa"
                className="inline-flex items-center gap-2 border border-[#C4973A]/35 text-[#C4973A] font-sans font-light text-sm px-6 py-3 rounded-full hover:bg-[#C4973A]/5 hover:border-[#C4973A]/60 transition-all duration-300 self-start md:self-auto"
              >
                <Map className="w-4 h-4" />
                Ver en mapa
              </Link>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-2 mb-10">
              {/* Tipo */}
              <div className="flex gap-2 flex-wrap">
                {TIPO_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setTipo(opt.value)}
                    className={`font-sans text-sm font-light px-5 py-2 rounded-full border transition-all duration-200 ${
                      tipo === opt.value
                        ? "bg-[#C4973A] text-white border-[#C4973A]"
                        : "border-[#C4973A]/30 text-[#9A8B7A] hover:border-[#C4973A]/55 hover:text-[#C4973A]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              {/* Separator */}
              <div className="w-px h-8 bg-[#C4973A]/15 self-center hidden sm:block" />
              {/* Acción */}
              <div className="flex gap-2 flex-wrap">
                {ACCION_OPTIONS.map((opt) => (
                  <button
                    key={String(opt.value)}
                    onClick={() => setAccion(opt.value)}
                    className={`font-sans text-sm font-light px-5 py-2 rounded-full border transition-all duration-200 ${
                      accion === opt.value
                        ? "bg-[#C4973A] text-white border-[#C4973A]"
                        : "border-[#C4973A]/30 text-[#9A8B7A] hover:border-[#C4973A]/55 hover:text-[#C4973A]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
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
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {properties.map((p) => (
                  <PropertyCard key={p.id} property={p} />
                ))}
              </div>
            ) : (
              <div className="text-center py-24">
                <p className="font-serif text-2xl font-light text-[#9A8B7A] mb-3">
                  Sin resultados
                </p>
                <p className="font-sans font-light text-[#9A8B7A] text-sm">
                  Ajusta los filtros o explora el mapa
                </p>
              </div>
            )}
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}
