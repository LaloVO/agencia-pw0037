import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, MessageCircle, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSiteUser } from "@/hooks/useSiteUser";

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/propiedades", label: "Propiedades" },
  { href: "/mapa", label: "Mapa" },
  { href: "/solicita-inmueble", label: "Búsqueda" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user } = useSiteUser();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  const phone = user?.telefono_usuario ?? "8446028882";
  const waUrl = `https://wa.me/52${phone.replace(/\D/g, "")}`;

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-[#F6EFE3]/92 backdrop-blur-md shadow-[0_1px_0_0_rgba(196,151,58,0.18)]"
            : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 md:h-20 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <span className="font-serif text-[2rem] font-semibold text-[#C4973A] leading-none tracking-tight group-hover:opacity-75 transition-opacity duration-300">
              Agencia
            </span>
            <div className="hidden sm:block leading-none">
              <p className="font-sans text-[9px] font-light tracking-[0.22em] text-[#9A8B7A] uppercase">
                Real Estate Company
              </p>
              <p className="font-sans text-[13px] font-medium text-[#1C1813] tracking-[0.05em]">
                Grupo Inmobiliario
              </p>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  "font-sans text-sm font-light tracking-wide transition-colors duration-200",
                  location.pathname === link.href
                    ? "text-[#C4973A]"
                    : "text-[#1C1813]/65 hover:text-[#C4973A]"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 bg-[#C4973A] text-white text-sm font-sans font-medium px-5 py-2.5 rounded-full hover:bg-[#B08530] transition-colors duration-300 hover:shadow-[0_6px_20px_rgba(196,151,58,0.28)]"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            Contáctame
          </a>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(true)}
            className="md:hidden p-2 text-[#1C1813]/65 hover:text-[#C4973A] transition-colors"
            aria-label="Abrir menú"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Backdrop */}
      <div
        className={cn(
          "fixed inset-0 z-50 bg-[#1C1813]/35 backdrop-blur-[3px] transition-opacity duration-300 md:hidden",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setOpen(false)}
      />

      {/* Slide-out glass drawer */}
      <aside
        className={cn(
          "fixed top-0 right-0 bottom-0 z-50 w-72 bg-[#F6EFE3]/96 backdrop-blur-2xl shadow-[-2px_0_40px_rgba(28,24,19,0.12)] transition-transform duration-[400ms] ease-[cubic-bezier(0.32,0.72,0,1)] md:hidden flex flex-col",
          open ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between px-6 h-16 border-b border-[#C4973A]/12">
          <div className="flex items-center gap-2.5">
            <span className="font-serif text-2xl font-semibold text-[#C4973A] leading-none">Agencia</span>
            <span className="font-sans text-xs font-light text-[#9A8B7A] tracking-wide">Grupo Inmobiliario</span>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="p-2 text-[#1C1813]/50 hover:text-[#C4973A] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Links */}
        <nav className="flex-1 px-6 py-8 flex flex-col">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={cn(
                "font-sans text-lg font-light py-4 border-b border-[#C4973A]/8 transition-colors duration-200 last:border-0",
                location.pathname === link.href
                  ? "text-[#C4973A]"
                  : "text-[#1C1813]/75 hover:text-[#C4973A]"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Contact CTAs */}
        <div className="px-6 pb-8 flex flex-col gap-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-[#C4973A] text-white font-sans font-medium py-3.5 rounded-full hover:bg-[#B08530] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp
          </a>
          <a
            href={`tel:${phone}`}
            className="flex items-center justify-center gap-2 border border-[#C4973A]/30 text-[#C4973A] font-sans font-light py-3.5 rounded-full hover:bg-[#C4973A]/5 transition-colors"
          >
            <Phone className="w-4 h-4" />
            {phone}
          </a>
        </div>
      </aside>
    </>
  );
}
