import { useState } from 'react';
import { Instagram, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { BRAND_INFO, buildWhatsAppUrl, MEDIA_ASSETS } from '../data/storeData';
import { arcadeAudio } from '../utils/arcadeAudio';
import { FloatingParticles } from './FloatingParticles';

export function LocationAndFooter() {
  const [locationImgError, setLocationImgError] = useState(false);
  const [footerLogoError, setFooterLogoError] = useState(false);

  const whatsappHref = buildWhatsAppUrl(
    'Olá! Gostaria de confirmar o horário de atendimento na Rua Francisco Derosso, 5811.'
  );

  return (
    <>
      {/* Section: Location, Glowing Showcase with Reflection & Interactive Map */}
      <section
        id="localizacao"
        className="relative overflow-hidden py-16 sm:py-20 bg-gradient-to-b from-white via-[#F9F9FB] to-white border-b border-slate-200"
      >
        <FloatingParticles color="black" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 right-10 w-80 h-80 rounded-full bg-[#FACC15]/15 blur-3xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Glowing Location Image with Glossy Floor Reflection */}
          {!locationImgError && (
            <div className="mb-12 bg-[#0B0B0E] rounded-2xl p-6 sm:p-10 border border-[#FACC15]/30 glow-gold overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 text-white">
                  <p className="text-xs sm:text-sm font-semibold text-[#FACC15] tracking-wide">
                    Nosso Espaço em Curitiba
                  </p>
                  <h2
                    className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white leading-tight"
                    style={{ textWrap: 'balance' }}
                  >
                    Higiene rigorosa, organização e ambiente tranquilo para receber você e seu pet
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-white/80 leading-relaxed">
                    Nossa loja física na Rua Francisco Derosso foi planejada para manter rações,
                    medicamentos e acessórios armazenados com máxima higiene e atender cada pet com
                    calma e carinho.
                  </p>
                </div>

                <div className="lg:col-span-7 flex flex-col items-center">
                  {/* Main Glowing Image */}
                  <div className="w-full rounded-2xl overflow-hidden border border-[#FACC15]/55 glow-gold bg-black">
                    <img
                      src={MEDIA_ASSETS.locationImageUrl}
                      alt="Fachada e espaço físico PlayFul Pets Brasil na Rua Francisco Derosso, 5811 em Curitiba"
                      referrerPolicy="no-referrer"
                      onError={() => setLocationImgError(true)}
                      className="w-full h-64 sm:h-80 object-cover object-center"
                    />
                  </div>
                  {/* Architectural Floor Reflection */}
                  <div
                    aria-hidden="true"
                    className="w-full h-14 sm:h-16 overflow-hidden rounded-b-2xl opacity-35 select-none pointer-events-none"
                    style={{
                      maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.75), transparent)',
                      WebkitMaskImage:
                        'linear-gradient(to bottom, rgba(0,0,0,0.75), transparent)',
                    }}
                  >
                    <img
                      src={MEDIA_ASSETS.locationImageUrl}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="w-full h-64 sm:h-80 object-cover object-bottom -scale-y-100 blur-[1px]"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Address Info in Frosted Glass & Embedded Map */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between glass-light rounded-2xl p-6 sm:p-8">
              <div>
                <p className="text-xs sm:text-sm font-semibold text-[#B45309] tracking-wide">
                  Venha nos visitar
                </p>
                <h2
                  className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0B0B0E] tracking-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Estamos na Rua Francisco Derosso, 5811
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#4A4E5A] leading-relaxed">
                  Localização prática no eixo Xaxim / Boqueirão em Curitiba, com acesso fácil para
                  trazer seu pet para o horário marcado de estética animal ou retirar suas rações e
                  kits.
                </p>

                <div className="mt-6 space-y-4 pt-6 border-t border-black/10 text-sm text-[#111115]">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#0B0B0E] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-bold text-[#0B0B0E]">{BRAND_INFO.address}</p>
                      <p className="text-[#4A4E5A]">{BRAND_INFO.neighborhood}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#0B0B0E] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-bold text-[#0B0B0E] tabular-nums">
                        WhatsApp: {BRAND_INFO.whatsappDisplay}
                      </p>
                      <p className="text-[#4A4E5A]">
                        Consulte horários disponíveis e agendamentos de sábados
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a
                  href={BRAND_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => arcadeAudio.playHoverBlip()}
                  onClick={() => arcadeAudio.playMenuPop()}
                  className="flex-1 inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 rounded-xl btn-glow-yellow text-sm whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B0B0E]"
                >
                  <Navigation className="w-4 h-4" aria-hidden="true" />
                  <span>Traçar Rota no Google Maps</span>
                </a>

                <a
                  href={BRAND_INFO.wazeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => arcadeAudio.playHoverBlip()}
                  onClick={() => arcadeAudio.playMenuPop()}
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl btn-glow-dark text-sm whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B0B0E]"
                >
                  <span>Abrir no Waze</span>
                </a>
              </div>
            </div>

            {/* Interactive Google Maps Embed + Brand Pin Overlay */}
            <div className="lg:col-span-7 relative min-h-[340px] sm:min-h-[400px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
              <iframe
                title="Mapa da PlayFul Pets Brasil na Rua Francisco Derosso, 5811 em Curitiba"
                src={BRAND_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[340px] sm:min-h-[400px] border-0"
              />

              {/* Custom Brand Pin Marker Card */}
              <div className="pointer-events-none absolute top-4 left-4 bg-[#0B0B0E]/90 backdrop-blur-md text-white rounded-xl px-4 py-2.5 shadow-lg border border-[#FACC15]/50 flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-full bg-[#FACC15] text-[#0B0B0E] flex items-center justify-center shrink-0 glow-gold-sm">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="leading-tight">
                  <p className="font-display text-xs font-bold text-white">
                    {BRAND_INFO.name}
                  </p>
                  <p className="text-[11px] text-[#FACC15]">
                    Rua Francisco Derosso, 5811
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet & Complete Brand Footer with Glowing Logo */}
      <footer className="relative overflow-hidden bg-[#0B0B0E] text-white py-12">
        <FloatingParticles color="white" density="compact" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/15">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3.5">
                {!footerLogoError && (
                  <span className="w-12 h-12 rounded-full overflow-hidden border border-[#FACC15]/80 glow-gold-sm shrink-0 bg-black">
                    <img
                      src={MEDIA_ASSETS.logoUrl}
                      alt="Logotipo PlayFul Pets Brasil"
                      referrerPolicy="no-referrer"
                      onError={() => setFooterLogoError(true)}
                      className="w-full h-full object-cover"
                    />
                  </span>
                )}
                <p className="font-display text-xl font-bold text-white">
                  {BRAND_INFO.name}
                </p>
              </div>
              <p className="mt-3.5 text-sm text-white/80 leading-relaxed max-w-md">
                O legado do Snoop e o cuidado sem pressa em Curitiba. Estética animal com hora
                marcada, adaptação para pets especiais, nutrição e farmácia pet.
              </p>
            </div>

            <div className="md:col-span-4 space-y-2 text-sm text-white/85">
              <p className="font-display font-bold text-[#FACC15]">Endereço &amp; Contato</p>
              <p>{BRAND_INFO.address}</p>
              <p className="tabular-nums">WhatsApp: {BRAND_INFO.whatsappDisplay}</p>
              <p>Instagram: {BRAND_INFO.instagramHandle}</p>
            </div>

            <div className="md:col-span-3 flex flex-col gap-3">
              <p className="font-display text-sm font-bold text-[#FACC15]">Atendimento Rápido</p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => arcadeAudio.playLevelUp()}
                className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#FACC15] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#FACC15]" aria-hidden="true" />
                <span>Chamar no WhatsApp</span>
              </a>
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => arcadeAudio.playMenuPop()}
                className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#FACC15] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#FACC15]" aria-hidden="true" />
                <span>Seguir {BRAND_INFO.instagramHandle}</span>
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/65">
            <p>© {new Date().getFullYear()} {BRAND_INFO.name}. Todos os direitos reservados.</p>
            <p>Rua Francisco Derosso, 5811 – Curitiba, PR</p>
          </div>
        </div>
      </footer>
    </>
  );
}
