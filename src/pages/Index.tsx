import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AgentHero from "@/components/home/AgentHero";
import AgentIdentidad from "@/components/home/AgentIdentidad";
import AgentServicios from "@/components/home/AgentServicios";
import AgentPropiedades from "@/components/home/AgentPropiedades";
import AgentPerfil from "@/components/home/AgentPerfil";
import AgentContacto from "@/components/home/AgentContacto";
import { useSiteUser } from "@/hooks/useSiteUser";

export default function Index() {
  const { user } = useSiteUser();

  return (
    <>
      <Helmet>
        <title>
          {user?.nombre_usuario
            ? `${user.nombre_usuario} — Agencia`
            : "Agencia — Tu Patrimonio, Mi Compromiso"}
        </title>
        <meta
          name="description"
          content="Agencia. Asesoría inmobiliaria personalizada en terrenos, casas y propiedades. Tu patrimonio, mi compromiso."
        />
      </Helmet>

      {/* Single beige canvas — no background changes anywhere */}
      <div className="min-h-screen bg-[#F6EFE3]">
        <Navbar />
        <AgentHero />
        <AgentIdentidad />
        <AgentServicios />
        <AgentPropiedades />
        <AgentPerfil />
        <AgentContacto />
        <Footer />
      </div>
    </>
  );
}
