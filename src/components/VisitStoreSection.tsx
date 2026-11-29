import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  MessageCircle,
  Navigation,
  Pause,
  Play,
} from 'lucide-react';
import { BRAND_INFO, buildWhatsAppUrl, STORE_GALLERY_PHOTOS } from '../data/storeData';
import { arcadeAudio } from '../utils/arcadeAudio';
import { FloatingParticles } from './FloatingParticles';

export function VisitStoreSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const total = STORE_GALLERY_PHOTOS.length;

  useEffect(() => {
    if (!isAutoPlaying || isHovered) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 3500);

    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isHovered, total]);

  const handlePrev = () => {
    arcadeAudio.playMenuPop();
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    arcadeAudio.playMenuPop();
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleSelect = (idx: number) => {
    arcadeAudio.playMenuPop();
    setActiveIndex(idx);
  };

  const whatsappUrl = buildWhatsAppUrl(
    'Olá! Vi as fotos da loja física no site e gostaria de agendar uma visita ou horário na PlayFul Pets Brasil.'
  );

  return (
    <section
      id="visite-nossa-loja"
      className="relative overflow-hidden py-16 sm:py-20 bg-gradient-to-b from-white via-[#F6F6F9] to-white border-b border-slate-200"
    >
      <FloatingParticles color="black" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-10 w-80 h-80 rounded-full bg-[#FACC15]/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-10 w-80 h-80 rounded-full bg-[#FACC15]/15 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-xs sm:text-sm font-semibold text-[#B45309] tracking-wide">
            Tour pelo Espaço Físico
          </p>
          <h2
            className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B0B0E] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Visite Nossa Loja
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#4A4E5A] leading-relaxed">
            Conheça por dentro nosso ambiente preparado com higiene rigorosa, organização e
            acolhimento para cuidar do seu melhor amigo na Rua Francisco Derosso, 5811.
          </p>
        </div>

        {/* Single Unified Alternating Store Gallery Block */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="rounded-3xl overflow-hidden bg-[#0B0B0E] border border-[#FACC15]/40 glow-gold"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left: Single Alternating Photo Frame */}
            <div className="lg:col-span-7 relative min-h-[320px] sm:min-h-[420px] lg:min-h-[480px] bg-black overflow-hidden">
              {STORE_GALLERY_PHOTOS.map((photoUrl, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <img
                    key={photoUrl}
                    src={photoUrl}
                    alt={`Ambiente da loja PlayFul Pets Brasil — foto ${idx + 1} de ${total}`}
                    referrerPolicy="no-referrer"
                    className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${
                      isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                    }`}
                  />
                );
              })}

              {/* Bottom Scrim & Controls */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/40 to-transparent z-20"
              />

              <div className="absolute inset-x-0 bottom-0 z-30 p-4 sm:p-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    onMouseEnter={() => arcadeAudio.playHoverBlip()}
                    aria-label="Foto anterior da loja"
                    className="w-10 h-10 rounded-full btn-glow-outline flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    onMouseEnter={() => arcadeAudio.playHoverBlip()}
                    aria-label="Próxima foto da loja"
                    className="w-10 h-10 rounded-full btn-glow-outline flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      arcadeAudio.playMenuPop();
                      setIsAutoPlaying((prev) => !prev);
                    }}
                    onMouseEnter={() => arcadeAudio.playHoverBlip()}
                    aria-label={isAutoPlaying ? 'Pausar galeria automática' : 'Retomar galeria automática'}
                    className="w-10 h-10 rounded-full btn-glow-outline flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
                  >
                    {isAutoPlaying ? (
                      <Pause className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4 ml-0.5" />
                    )}
                  </button>
                </div>

                <span className="px-3 py-1 rounded-lg bg-black/70 backdrop-blur-md border border-[#FACC15]/40 text-xs font-bold text-[#FACC15] tabular-nums">
                  {String(activeIndex + 1).padStart(2, '0')} / {total}
                </span>
              </div>
            </div>

            {/* Right: Frosted Glass Store Info & Slide Indicators */}
            <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between text-white glass-dark border-0">
              <div>
                <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#FACC15]">
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{BRAND_INFO.address}</span>
                </div>

                <h3
                  className="mt-3 font-display text-2xl sm:text-3xl font-bold text-white leading-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Um espaço seguro, limpo e pensado para o bem-estar do seu pet
                </h3>

                <p className="mt-3.5 text-sm sm:text-base text-white/85 leading-relaxed">
                  Venha conhecer pessoalmente nossa loja física, nossa farmácia veterinária, nossa
                  curadoria de rações super premium e o espaço de estética animal com hora marcada.
                </p>

                {/* Progress / Direct Slide Dots */}
                <div className="mt-6">
                  <p className="text-xs font-medium text-white/65 mb-2.5">
                    Alternando automaticamente entre {total} fotos da loja
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Selecionar foto da loja">
                    {STORE_GALLERY_PHOTOS.map((url, idx) => {
                      const active = idx === activeIndex;
                      return (
                        <button
                          key={url}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          aria-label={`Ver foto ${idx + 1} de ${total}`}
                          onClick={() => handleSelect(idx)}
                          className={`h-2.5 rounded-full transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] ${
                            active
                              ? 'w-7 bg-[#FACC15] shadow-[0_0_10px_rgba(250,204,21,0.7)]'
                              : 'w-2.5 bg-white/30 hover:bg-white/60'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/15 flex flex-col sm:flex-row gap-3">
                <a
                  href={BRAND_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => arcadeAudio.playHoverBlip()}
                  onClick={() => arcadeAudio.playMenuPop()}
                  className="flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl btn-glow-yellow text-sm whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Navigation className="w-4 h-4" aria-hidden="true" />
                  <span>Como Chegar</span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => arcadeAudio.playHoverBlip()}
                  onClick={() => arcadeAudio.playLevelUp()}
                  className="flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl btn-glow-outline text-sm whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
                >
                  <MessageCircle className="w-4 h-4 text-[#FACC15]" aria-hidden="true" />
                  <span>Chamar no WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
