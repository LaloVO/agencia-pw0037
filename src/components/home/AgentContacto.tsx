import { Link } from "react-router-dom";
import { MessageCircle, Search } from "lucide-react";
import { useSiteUser } from "@/hooks/useSiteUser";
import { useReveal } from "@/hooks/useReveal";

export default function AgentContacto() {
  const { user } = useSiteUser();
  const ornRef = useReveal();
  const titleRef = useReveal();
  const ctaRef = useReveal();

  const phone = user?.telefono_usuario ?? "8446028882";
  const waUrl = `https://wa.me/52${phone.replace(/\D/g, "")}`;

  return (
    <section className="py-32 px-6 text-center">
      <div className="max-w-4xl mx-auto">
        {/* Ornament */}
        <div ref={ornRef} className="reveal flex justify-center mb-14">
          <svg width="180" height="22" viewBox="0 0 180 22" fill="none" aria-hidden>
            <path
              className="ornament-path"
              d="M5 11 Q45 3, 90 11 Q135 19, 175 11"
              stroke="#C4973A"
              strokeWidth="0.75"
              fill="none"
              opacity="0.5"
            />
            <circle cx="90" cy="11" r="2.5" fill="#C4973A" opacity="0.65" />
            <circle cx="42" cy="5.5" r="1.2" fill="#C4973A" opacity="0.35" />
            <circle cx="138" cy="16.5" r="1.2" fill="#C4973A" opacity="0.35" />
          </svg>
        </div>

        {/* Display headline */}
        <div ref={titleRef} className="reveal mb-16">
          <h2
            className="font-serif italic font-light text-[#1C1813] leading-[1.05] mb-5"
            style={{ fontSize: "clamp(3rem, 9vw, 7.5rem)" }}
          >
            Hablemos
          </h2>
          <p className="font-sans font-light text-[#9A8B7A] text-lg">
            Tu patrimonio, mi compromiso — sin excepciones.
          </p>
        </div>

        {/* CTAs */}
        <div
          ref={ctaRef}
          className="reveal reveal-delay-1 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#C4973A] text-white font-sans font-medium px-10 py-4 rounded-full hover:bg-[#B08530] transition-all duration-300 hover:shadow-[0_10px_32px_rgba(196,151,58,0.35)] text-sm"
          >
            <MessageCircle className="w-5 h-5" />
            Contáctame por WhatsApp
          </a>
          <Link
            to="/solicita-inmueble"
            className="inline-flex items-center gap-2 border border-[#C4973A]/40 text-[#C4973A] font-sans font-light px-10 py-4 rounded-full hover:bg-[#C4973A]/5 hover:border-[#C4973A]/65 transition-all duration-300 text-sm"
          >
            <Search className="w-4 h-4" />
            Buscar mi propiedad
          </Link>
        </div>
      </div>
    </section>
  );
}
