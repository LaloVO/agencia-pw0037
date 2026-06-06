import { Link } from "react-router-dom";
import { MessageCircle, Phone, Instagram } from "lucide-react";
import { useSiteUser } from "@/hooks/useSiteUser";

export default function Footer() {
  const { user } = useSiteUser();
  const phone = user?.telefono_usuario ?? "8446028882";
  const waUrl = `https://wa.me/52${phone.replace(/\D/g, "")}`;

  return (
    <footer className="pt-20 pb-12 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Ornament */}
        <div className="flex justify-center mb-14">
          <svg width="180" height="22" viewBox="0 0 180 22" fill="none" aria-hidden>
            <path
              className="ornament-path"
              d="M5 11 Q45 3, 90 11 Q135 19, 175 11"
              stroke="#C4973A"
              strokeWidth="0.7"
              fill="none"
              opacity="0.5"
            />
            <circle cx="90" cy="11" r="2.5" fill="#C4973A" opacity="0.65" />
            <circle cx="42" cy="5.5" r="1.2" fill="#C4973A" opacity="0.35" />
            <circle cx="138" cy="16.5" r="1.2" fill="#C4973A" opacity="0.35" />
          </svg>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-14">
          {/* Brand */}
          <div>
            <div className="flex items-end gap-3 mb-5">
              <span className="font-serif text-4xl font-semibold text-[#C4973A] leading-none">Agencia</span>
              <span className="font-sans text-sm font-light text-[#9A8B7A] mb-0.5">Grupo Inmobiliario</span>
            </div>
            <p className="font-serif italic text-sm text-[#9A8B7A] leading-relaxed font-light">
              "Tu patrimonio,
              <br />
              mi compromiso"
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-sans text-[10px] tracking-[0.22em] uppercase text-[#C4973A] mb-5">Navegación</p>
            <ul className="space-y-3">
              {[
                { to: "/", label: "Inicio" },
                { to: "/propiedades", label: "Propiedades" },
                { to: "/mapa", label: "Mapa" },
                { to: "/solicita-inmueble", label: "Búsqueda Inteligente" },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="font-sans text-sm font-light text-[#9A8B7A] hover:text-[#C4973A] transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-sans text-[10px] tracking-[0.22em] uppercase text-[#C4973A] mb-5">Contacto</p>
            <div className="space-y-4">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 font-sans text-sm font-light text-[#9A8B7A] hover:text-[#C4973A] transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                WhatsApp
              </a>
              <a
                href={`tel:${phone}`}
                className="flex items-center gap-3 font-sans text-sm font-light text-[#9A8B7A] hover:text-[#C4973A] transition-colors"
              >
                <Phone className="w-4 h-4 shrink-0" />
                {phone}
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 font-sans text-sm font-light text-[#9A8B7A] hover:text-[#C4973A] transition-colors"
              >
                <Instagram className="w-4 h-4 shrink-0" />
                @agencia
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[#C4973A]/12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-sans text-xs font-light text-[#9A8B7A]">
            © {new Date().getFullYear()} Agencia. Todos los derechos reservados.
          </p>
          <p className="font-sans text-xs font-light text-[#9A8B7A]/50 tracking-wider">
            Real Estate Company
          </p>
        </div>
      </div>
    </footer>
  );
}
