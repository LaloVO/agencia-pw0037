import { Link } from "react-router-dom";
import { MessageCircle, ChevronDown } from "lucide-react";
import { useSiteUser } from "@/hooks/useSiteUser";

export default function AgentHero() {
  const { user } = useSiteUser();
  const phone = user?.telefono_usuario ?? "8446028882";
  const waUrl = `https://wa.me/52${phone.replace(/\D/g, "")}`;

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20 overflow-hidden">
      {/* Ghost Agencia backdrop — enormous calligraphic mark */}
      <span
        aria-hidden
        className="absolute inset-0 flex items-center justify-center select-none pointer-events-none overflow-hidden"
      >
        <span
          className="font-serif font-semibold text-[#C4973A] leading-none"
          style={{
            fontSize: "clamp(220px, 42vw, 520px)",
            opacity: 0.032,
            letterSpacing: "-0.04em",
          }}
        >
          Agencia
        </span>
      </span>

      {/* Floating gold dot — top right */}
      <span
        aria-hidden
        className="absolute top-[22%] right-[12%] w-2.5 h-2.5 rounded-full bg-[#C4973A] opacity-50 animate-float"
      />
      {/* Floating gold dot — bottom left */}
      <span
        aria-hidden
        className="absolute bottom-[28%] left-[10%] w-1.5 h-1.5 rounded-full bg-[#C4973A] opacity-35 animate-float"
        style={{ animationDelay: "2.5s" }}
      />

      {/* Main content */}
      <div className="relative z-10 text-center max-w-3xl mx-auto">
        {/* Logo mark */}
        <div
          className="hero-item flex items-center justify-center gap-4 mb-12"
          style={{ animationDelay: "0ms" }}
        >
          <span className="font-serif text-5xl md:text-6xl font-semibold text-[#C4973A] leading-none">
            Agencia
          </span>
          <div className="text-left border-l border-[#C4973A]/30 pl-4">
            <p className="font-sans text-[10px] tracking-[0.28em] uppercase text-[#9A8B7A] font-light">
              Real Estate Company
            </p>
            <p className="font-sans text-base md:text-lg font-light text-[#1C1813] tracking-[0.08em]">
              Grupo Inmobiliario
            </p>
          </div>
        </div>

        {/* Main headline — Cormorant italic display */}
        <h1
          className="hero-item font-serif font-light text-[#1C1813] leading-[1.08] mb-6"
          style={{
            fontSize: "clamp(2.6rem, 5.5vw, 4.8rem)",
            animationDelay: "120ms",
          }}
        >
          Tu nuevo comienzo
          <br />
          <em className="not-italic font-normal italic text-[#C4973A]">está aquí</em>
        </h1>

        {/* Subtitle */}
        <p
          className="hero-item font-sans font-light text-[#9A8B7A] text-base md:text-lg tracking-wide mb-14"
          style={{ animationDelay: "240ms" }}
        >
          Más que propiedades — creamos hogares
        </p>

        {/* CTAs */}
        <div
          className="hero-item flex flex-col sm:flex-row items-center justify-center gap-4"
          style={{ animationDelay: "360ms" }}
        >
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#C4973A] text-white font-sans font-medium text-sm px-8 py-3.5 rounded-full hover:bg-[#B08530] transition-all duration-300 hover:shadow-[0_8px_28px_rgba(196,151,58,0.32)]"
          >
            <MessageCircle className="w-4 h-4" />
            Hablemos
          </a>
          <Link
            to="/propiedades"
            className="inline-flex items-center gap-2 border border-[#C4973A]/40 text-[#C4973A] font-sans font-light text-sm px-8 py-3.5 rounded-full hover:bg-[#C4973A]/5 hover:border-[#C4973A]/65 transition-all duration-300"
          >
            Ver propiedades
          </Link>
        </div>
      </div>

      {/* Bottom ornament */}
      <div className="absolute bottom-20 left-0 right-0 flex justify-center pointer-events-none">
        <svg width="200" height="24" viewBox="0 0 200 24" fill="none" aria-hidden>
          <path
            className="ornament-path"
            d="M10 12 Q55 4, 100 12 Q145 20, 190 12"
            stroke="#C4973A"
            strokeWidth="0.75"
            fill="none"
            opacity="0.4"
          />
          <circle cx="100" cy="12" r="2.5" fill="#C4973A" opacity="0.55" />
          <circle cx="50" cy="6.5" r="1.2" fill="#C4973A" opacity="0.28" />
          <circle cx="150" cy="17.5" r="1.2" fill="#C4973A" opacity="0.28" />
        </svg>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-7 left-0 right-0 flex justify-center">
        <ChevronDown className="w-4 h-4 text-[#C4973A]/45 animate-bounce" />
      </div>
    </section>
  );
}
