import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FormularioMultiStep from "@/components/home/FormularioMultiStep";
import { useSiteUser } from "@/hooks/useSiteUser";

export default function SolicitaInmueble() {
  const { user } = useSiteUser();

  return (
    <>
      <Helmet>
        <title>
          Búsqueda Inteligente — {user?.nombre_usuario ?? "Agencia"}
        </title>
        <meta
          name="description"
          content="Completa nuestra búsqueda inteligente de 6 pasos para encontrar tu propiedad ideal."
        />
      </Helmet>

      <div className="min-h-screen bg-[#F6EFE3]">
        <Navbar />

        <main className="pt-28 pb-20 px-6">
          <div className="max-w-5xl mx-auto">
            {/* Header */}
            <div className="text-center mb-14">
              <p className="font-sans text-xs tracking-[0.25em] uppercase text-[#C4973A] mb-3">
                Servicio personalizado
              </p>
              <h1 className="font-serif text-4xl md:text-5xl font-medium text-[#1C1813] leading-tight mb-4">
                Búsqueda Inteligente
              </h1>
              <p className="font-sans font-light text-[#9A8B7A] text-base max-w-xl mx-auto leading-relaxed">
                Cuéntanos tu presupuesto, necesidades y estilo de vida. Encontraremos las
                propiedades perfectas para ti.
              </p>
            </div>

            <FormularioMultiStep />
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}
