import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, Bed, Bath, Square, Car, MapPin, MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { fetchProperty, formatPrice } from "@/lib/cbf";
import { useSiteUser } from "@/hooks/useSiteUser";
import { useState } from "react";

const PropertyDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useSiteUser();
  const [activeImage, setActiveImage] = useState(0);

  const {
    data: property,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["property", id],
    queryFn: () => fetchProperty(id!),
    enabled: !!id,
  });

  const phone = user?.telefono_usuario?.replace(/\D/g, "") ?? "";
  const waMsg = property
    ? encodeURIComponent(`Hola, me interesa la propiedad: ${property.nombre}`)
    : "";
  const waUrl = `https://wa.me/52${phone}?text=${waMsg}`;

  if (isLoading) {
    return (
      <>
        <Navbar />
        <main className="pt-24 min-h-screen bg-[#F6EFE3] px-6 max-w-5xl mx-auto animate-pulse">
          <div className="h-6 bg-white/40 rounded-full w-32 mb-10" />
          <div className="aspect-video bg-white/30 rounded-3xl mb-8" />
          <div className="h-10 bg-white/30 rounded-2xl w-1/2 mb-4" />
          <div className="h-4 bg-white/20 rounded-full w-1/3" />
        </main>
        <Footer />
      </>
    );
  }

  if (error || !property) {
    return (
      <>
        <Navbar />
        <main className="pt-24 min-h-screen bg-[#F6EFE3] flex items-center justify-center">
          <div className="text-center">
            <p className="font-serif text-2xl font-light text-[#9A8B7A] mb-6">
              Propiedad no encontrada
            </p>
            <Link
              to="/propiedades"
              className="font-sans text-sm font-light text-[#C4973A] border-b border-[#C4973A]/40 pb-0.5 hover:border-[#C4973A] transition-colors"
            >
              Ver todas las propiedades
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const images = property.imagenes_propiedades ?? [];
  const tipoAccion = property.id_tipo_accion === 2 ? "Renta" : "Venta";

  return (
    <>
      <Helmet>
        <title>{property.nombre} — Agencia</title>
        <meta
          name="description"
          content={property.descripcion ?? `${property.nombre} — Agencia`}
        />
      </Helmet>

      <div className="min-h-screen bg-[#F6EFE3]">
        <Navbar />

        <main className="pt-24 pb-20 px-6">
          <div className="max-w-5xl mx-auto">
            {/* Back */}
            <Link
              to="/propiedades"
              className="inline-flex items-center gap-2 font-sans text-sm font-light text-[#9A8B7A] hover:text-[#C4973A] transition-colors mb-10"
            >
              <ArrowLeft className="w-4 h-4" />
              Volver a propiedades
            </Link>

            <div className="grid lg:grid-cols-[1fr_380px] gap-12 items-start">
              {/* Left: images + info */}
              <div>
                {/* Main image */}
                <div className="aspect-[16/10] rounded-3xl overflow-hidden bg-[#EFE4D0] mb-3">
                  {images[activeImage]?.image_url ? (
                    <img
                      src={images[activeImage].image_url}
                      alt={property.nombre}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="font-serif text-6xl font-semibold text-[#C4973A]/18">Agencia</span>
                    </div>
                  )}
                </div>

                {/* Thumbnails */}
                {images.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
                    {images.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveImage(i)}
                        className={`shrink-0 w-16 h-16 rounded-xl overflow-hidden transition-all duration-200 ${
                          i === activeImage
                            ? "ring-2 ring-[#C4973A] ring-offset-2 ring-offset-[#F6EFE3]"
                            : "opacity-55 hover:opacity-80"
                        }`}
                      >
                        <img
                          src={img.image_url}
                          alt=""
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </button>
                    ))}
                  </div>
                )}

                {/* Property info */}
                <div className="mt-10">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="font-sans text-xs font-medium text-[#C4973A] bg-[#C4973A]/8 border border-[#C4973A]/20 px-3 py-1 rounded-full">
                      {tipoAccion}
                    </span>
                    {property.tipo && (
                      <span className="font-sans text-xs font-light text-[#9A8B7A] capitalize">
                        {property.tipo}
                      </span>
                    )}
                  </div>

                  <h1 className="font-serif text-3xl md:text-4xl font-medium text-[#1C1813] mb-2">
                    {property.nombre}
                  </h1>

                  {(property.colonia ?? property.direccion) && (
                    <p className="font-sans text-sm font-light text-[#9A8B7A] flex items-center gap-1.5 mb-8">
                      <MapPin className="w-4 h-4 shrink-0" />
                      {property.colonia ?? property.direccion}
                    </p>
                  )}

                  {/* Stats */}
                  <div className="flex flex-wrap gap-6 mb-8 py-6 border-y border-[#C4973A]/10">
                    {property.habitaciones != null && (
                      <div className="flex items-center gap-2">
                        <Bed className="w-4 h-4 text-[#C4973A]" />
                        <span className="font-sans text-sm font-light text-[#9A8B7A]">
                          {property.habitaciones} recámaras
                        </span>
                      </div>
                    )}
                    {property.banios != null && (
                      <div className="flex items-center gap-2">
                        <Bath className="w-4 h-4 text-[#C4973A]" />
                        <span className="font-sans text-sm font-light text-[#9A8B7A]">
                          {property.banios} baños
                        </span>
                      </div>
                    )}
                    {property.area != null && (
                      <div className="flex items-center gap-2">
                        <Square className="w-4 h-4 text-[#C4973A]" />
                        <span className="font-sans text-sm font-light text-[#9A8B7A]">
                          {property.area} m²
                        </span>
                      </div>
                    )}
                    {property.estacionamientos != null && (
                      <div className="flex items-center gap-2">
                        <Car className="w-4 h-4 text-[#C4973A]" />
                        <span className="font-sans text-sm font-light text-[#9A8B7A]">
                          {property.estacionamientos} cajones
                        </span>
                      </div>
                    )}
                  </div>

                  {property.descripcion && (
                    <div>
                      <p className="font-sans text-xs tracking-[0.22em] uppercase text-[#C4973A] mb-3">
                        Descripción
                      </p>
                      <p className="font-sans font-light text-[#9A8B7A] leading-relaxed whitespace-pre-line">
                        {property.descripcion}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Right: price + CTA sticky card */}
              <div className="lg:sticky lg:top-28">
                <div className="bg-white/50 backdrop-blur-sm border border-[#C4973A]/18 rounded-3xl p-7">
                  <p className="font-serif text-3xl font-semibold text-[#C4973A] mb-1">
                    {formatPrice(property.precio)}
                  </p>
                  <p className="font-sans text-xs font-light text-[#9A8B7A] mb-8">
                    {tipoAccion}
                  </p>

                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full bg-[#C4973A] text-white font-sans font-medium py-3.5 rounded-full hover:bg-[#B08530] transition-all duration-300 hover:shadow-[0_8px_28px_rgba(196,151,58,0.3)] mb-3"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Consultar por WhatsApp
                  </a>

                  <Link
                    to="/solicita-inmueble"
                    className="flex items-center justify-center gap-2 w-full border border-[#C4973A]/35 text-[#C4973A] font-sans font-light py-3.5 rounded-full hover:bg-[#C4973A]/5 hover:border-[#C4973A]/60 transition-all duration-300 text-sm"
                  >
                    Búsqueda inteligente
                  </Link>

                  {/* Asesor info */}
                  {user && (
                    <div className="mt-7 pt-6 border-t border-[#C4973A]/10 flex items-center gap-3">
                      <img
                        src={user.imagen_perfil_usuario ?? "/agent-avatar.svg"}
                        alt={user.nombre_usuario}
                        className="w-10 h-10 rounded-full object-cover object-top"
                      />
                      <div>
                        <p className="font-sans text-sm font-medium text-[#1C1813]">
                          {user.nombre_usuario}
                        </p>
                        <p className="font-sans text-xs font-light text-[#9A8B7A]">
                          Asesora inmobiliaria
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default PropertyDetail;
