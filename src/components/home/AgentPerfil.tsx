import { MessageCircle } from "lucide-react";
import { useSiteUser } from "@/hooks/useSiteUser";
import { useReveal } from "@/hooks/useReveal";

export default function AgentPerfil() {
  const { user } = useSiteUser();
  const portraitRef = useReveal();
  const bioRef = useReveal();

  const phone = user?.telefono_usuario ?? "8446028882";
  const waUrl = `https://wa.me/52${phone.replace(/\D/g, "")}`;

  return (
    <section className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
          {/* Portrait */}
          <div ref={portraitRef} className="reveal flex justify-center">
            <div className="relative w-60 h-60 md:w-76 md:h-76" style={{ width: "clamp(220px, 30vw, 310px)", height: "clamp(220px, 30vw, 310px)" }}>
              {/* Outer gold ring */}
              <div className="absolute inset-0 rounded-full border border-[#C4973A]/25" />
              {/* Inner ring */}
              <div className="absolute inset-[10px] rounded-full border border-[#C4973A]/12" />
              {/* Portrait circle */}
              <div className="absolute inset-[10px] rounded-full overflow-hidden bg-[#EFE4D0]">
                <img
                  src={user?.imagen_perfil_usuario ?? "/agent-avatar.svg"}
                  alt={user?.nombre_usuario ?? "Asesora Agencia"}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* Gold accent dot — top */}
              <div className="absolute top-1 right-[22%] w-3 h-3 rounded-full bg-[#C4973A]" />
              {/* Subtle float ring */}
              <div className="absolute -inset-3 rounded-full border border-[#C4973A]/8 animate-float" style={{ animationDuration: "8s" }} />
            </div>
          </div>

          {/* Bio */}
          <div ref={bioRef} className="reveal reveal-delay-2">
            <div className="flex items-center gap-3 mb-7">
              <span
                aria-hidden
                className="font-serif font-bold text-[#C4973A] leading-none select-none"
                style={{ fontSize: "clamp(3.5rem, 8vw, 7rem)", opacity: 0.065 }}
              >
                04
              </span>
              <div style={{ marginLeft: "calc(clamp(3.5rem, 8vw, 7rem) * -0.3)" }}>
                <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-[#C4973A] mb-0.5">
                  Asesora
                </p>
                <h2 className="font-serif text-2xl md:text-3xl font-medium text-[#1C1813]">
                  {user?.nombre_usuario ?? "Agencia"}
                </h2>
              </div>
            </div>

            <p className="font-sans font-light text-[#9A8B7A] leading-relaxed mb-8 text-base">
              Asesora inmobiliaria comprometida con encontrar el hogar ideal para cada cliente.
              Con presencia en Monterrey y zona norte, ofrezco un servicio personalizado,
              honesto y transparente en cada operación.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#C4973A] text-white font-sans font-medium text-sm px-6 py-3 rounded-full hover:bg-[#B08530] transition-all duration-300 hover:shadow-[0_8px_28px_rgba(196,151,58,0.3)]"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
              <a
                href={`tel:${phone}`}
                className="inline-flex items-center gap-2 border border-[#C4973A]/35 text-[#C4973A] font-sans font-light text-sm px-6 py-3 rounded-full hover:bg-[#C4973A]/5 hover:border-[#C4973A]/60 transition-all duration-300"
              >
                {phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
