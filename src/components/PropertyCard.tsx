import { Link } from "react-router-dom";
import { Bed, Bath, Square, MapPin } from "lucide-react";
import { CBFProperty, formatPrice } from "@/lib/cbf";

interface PropertyCardProps {
  property: CBFProperty;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const img = property.imagenes_propiedades?.[0]?.image_url;
  const tipoAccion = property.id_tipo_accion === 2 ? "Renta" : "Venta";

  return (
    <Link
      to={`/properties/${property.id}`}
      className="group block bg-white/45 backdrop-blur-sm border border-[#C4973A]/14 rounded-3xl overflow-hidden hover:border-[#C4973A]/35 hover:shadow-[0_12px_40px_rgba(196,151,58,0.12)] transition-all duration-500"
    >
      {/* Image */}
      <div className="aspect-[4/3] overflow-hidden bg-[#EFE6D3] relative">
        {img ? (
          <img
            src={img}
            alt={property.nombre}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="font-serif text-4xl font-semibold text-[#C4973A]/18">Agencia</span>
          </div>
        )}
        {/* Type tag */}
        <span className="absolute top-3 right-3 font-sans text-[11px] font-medium text-[#C4973A] bg-[#F6EFE3]/90 backdrop-blur-sm px-3 py-1 rounded-full border border-[#C4973A]/20">
          {tipoAccion}
        </span>
      </div>

      {/* Info */}
      <div className="p-5">
        <p className="font-serif text-lg font-medium text-[#1C1813] mb-1 line-clamp-1 group-hover:text-[#C4973A] transition-colors duration-300">
          {property.nombre}
        </p>
        {(property.colonia ?? property.direccion) && (
          <p className="font-sans text-xs font-light text-[#9A8B7A] flex items-center gap-1.5 mb-4">
            <MapPin className="w-3 h-3 shrink-0" />
            {property.colonia ?? property.direccion}
          </p>
        )}

        <div className="flex items-center gap-4 text-[11px] font-sans font-light text-[#9A8B7A] mb-4">
          {property.habitaciones != null && (
            <span className="flex items-center gap-1">
              <Bed className="w-3.5 h-3.5" />
              {property.habitaciones}
            </span>
          )}
          {property.banios != null && (
            <span className="flex items-center gap-1">
              <Bath className="w-3.5 h-3.5" />
              {property.banios}
            </span>
          )}
          {property.area != null && (
            <span className="flex items-center gap-1">
              <Square className="w-3.5 h-3.5" />
              {property.area}m²
            </span>
          )}
        </div>

        <p className="font-serif text-xl font-semibold text-[#C4973A]">
          {formatPrice(property.precio)}
        </p>
      </div>
    </Link>
  );
}
