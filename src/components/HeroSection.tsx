import { useState } from 'react';
import { ArrowDown, Calendar, MapPin, PawPrint } from 'lucide-react';
import { BRAND_INFO, buildWhatsAppUrl, MEDIA_ASSETS } from '../data/storeData';
import { arcadeAudio } from '../utils/arcadeAudio';
import { FloatingParticles } from './FloatingParticles';

const HERO_PILLARS = [
  {
    title: 'Hora Marcada Sem Gaiolas',
    detail: 'Atendimento exclusivo, calmo e sem pressa',
  },
  {
    title: 'Especialistas em Adaptação',
    detail: 'Cuidado carinhoso para pets idosos e reativos',
  },
  {
    title: 'Saúde & Nutrição Pet',
    detail: 'Rações super premium, farmácia e orientação técnica',
  },
  {
    title: 'Entrega em Curitiba',
    detail: 'Pedido rápido pelo site ou WhatsApp',
  },
];

export function HeroSection() {
  const [videoError, setVideoError] = useState(false);

  const scheduleUrl = buildWhatsAppUrl(
    'Olá! Gostaria de agendar um horário de Estética Animal (Banho & Tosa) na PlayFul Pets Brasil.'
  );

  return (
    <section className="relative overflow-hidden bg-[#0B0B0E] text-white border-b border-white/10">
      <div className="relative">
        <FloatingParticles color="white" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/3 w-96 h-96 rounded-full bg-[#FACC15]/12 blur-3xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex items-center gap-2 text-sm font-medium text-[#FACC15] mb-4">
              <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{BRAND_INFO.address}</span>
            </div>

            <h1
              className="font-display font-bold tracking-tight text-white leading-[1.1] max-w-2xl"
              style={{
                fontSize: 'clamp(2.1rem, 3.7vw, 3.35rem)',
                textWrap: 'balance',
              }}
            >
              Cuidado completo, diversão e bem-estar para o seu melhor amigo em Curitiba.
            </h1>

            <p className="mt-5 text-base sm:text-lg text-white/85 leading-relaxed max-w-xl">
              Da ração super premium e farmácia pet à estética animal com hora marcada e cuidado
              sem pressa. Tudo o que o seu pet precisa em um só lugar, com atendimento carinhoso na
              Francisco Derosso.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#produtos"
                onMouseEnter={() => arcadeAudio.playHoverBlip()}
                onClick={() => arcadeAudio.playMenuPop()}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-xl btn-glow-yellow text-sm sm:text-base whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Ver Produtos em Oferta</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={scheduleUrl}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => arcadeAudio.playHoverBlip()}
                onClick={() => arcadeAudio.playLevelUp()}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-xl btn-glow-outline text-sm sm:text-base whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
              >
                <Calendar className="w-4 h-4 text-[#FACC15]" aria-hidden="true" />
                <span>Agendar Estética Animal</span>
              </a>
            </div>
          </div>

          {/* Right Media Column: Hero Video */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[260px] sm:min-h-[340px] lg:min-h-[420px] rounded-2xl overflow-hidden border border-[#FACC15]/40 bg-[#141419] glow-gold">
              {!videoError ? (
                <video
                  src={MEDIA_ASSETS.heroVideoUrl}
                  poster="/src/assets/images/hero_playful_pets_1795546561734.jpg"
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-label="Vídeo PlayFul Pets Brasil: pets interagindo e logotipo iluminado"
                  onError={() => setVideoError(true)}
                  className="w-full h-full lg:h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#18181F] to-[#0B0B0E]">
                  <PawPrint className="w-14 h-14 text-[#FACC15] mb-3" aria-hidden="true" />
                  <p className="font-display text-xl font-bold text-white">
                    {BRAND_INFO.name}
                  </p>
                  <p className="text-sm text-white/75 mt-1">{BRAND_INFO.address}</p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B0B0E]/70 to-transparent"
              />
            </div>
          </div>
        </div>
        </div>
      </div>

      {/* 4-column Frosted Glass Value Strip */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#F9F9FB] via-white to-[#F9F9FB] text-[#111115] border-t border-slate-200">
        <FloatingParticles color="black" density="compact" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {HERO_PILLARS.map((item) => (
              <div key={item.title} className="glass-light rounded-xl px-4 py-3.5">
                <p className="font-display text-sm font-bold text-[#0B0B0E]">
                  {item.title}
                </p>
                <p className="text-xs sm:text-sm text-[#4A4E5A] mt-1">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
