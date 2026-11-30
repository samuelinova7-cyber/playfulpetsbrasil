import { useState } from 'react';
import { CalendarCheck, Check, ChevronDown, MessageCircle, Scissors } from 'lucide-react';
import {
  buildWhatsAppUrl,
  formatBRL,
  GROOMING_PACKAGES,
  MEDIA_ASSETS,
  PACKAGE_POLICIES,
  PET_SERVICES,
} from '../data/storeData';
import { arcadeAudio } from '../utils/arcadeAudio';
import { FloatingParticles } from './FloatingParticles';

type PetSize = 'Pequeno' | 'Médio' | 'Grande';

const PET_SIZES: PetSize[] = ['Pequeno', 'Médio', 'Grande'];

export function EsteticaAnimalSection() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(PET_SERVICES[0].id);
  const [petSize, setPetSize] = useState<PetSize>('Pequeno');
  const [openPolicyId, setOpenPolicyId] = useState<string | null>(PACKAGE_POLICIES[0].id);
  const [videoError, setVideoError] = useState(false);

  const selectedService =
    PET_SERVICES.find((s) => s.id === selectedServiceId) ?? PET_SERVICES[0];

  const bookingUrl = buildWhatsAppUrl(
    `Olá! Gostaria de agendar um horário de ${selectedService.title} para meu pet de porte ${petSize} na PlayFul Pets Brasil.`
  );

  const togglePolicy = (id: string) => {
    arcadeAudio.playMenuPop();
    setOpenPolicyId((curr) => (curr === id ? null : id));
  };

  return (
    <section
      id="estetica-animal"
      className="relative overflow-hidden py-16 sm:py-20 bg-gradient-to-b from-white via-[#F9F9FB] to-[#F3F4F6] border-b border-slate-200"
    >
      <FloatingParticles color="black" />
      {/* Subtle Ambient Light Orbs for Transparent Glass Refraction */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#FACC15]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 -left-24 w-80 h-80 rounded-full bg-[#FACC15]/15 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-semibold text-[#B45309] tracking-wide">
            Estética Animal · Banho &amp; Tosa com Hora Marcada
          </p>
          <h2
            className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B0B0E] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Estética Animal, Banho &amp; Tosa Sem Pressa e Pacotes Mensais
          </h2>
          <p className="mt-3 text-base text-[#4A4E5A] leading-relaxed">
            Um espaço preparado para higienizar e cuidar do seu pet com horário marcado, zero
            gaiolas lotadas, produtos hipoalergênicos de alta qualidade e respeito ao tempo de cada
            animal.
          </p>
        </div>

        {/* Asymmetric 2-Column Editorial Split */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Estética Animal Video Showcase */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[280px] sm:min-h-[360px] rounded-2xl overflow-hidden border border-[#FACC15]/45 bg-[#0B0B0E] glow-gold">
              {!videoError ? (
                <video
                  src={MEDIA_ASSETS.groomingVideoUrl}
                  poster="/src/assets/images/service_lava_pet_1795546563695.jpg"
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-label="Vídeo da Estética Animal e Banho e Tosa na PlayFul Pets Brasil"
                  onError={() => setVideoError(true)}
                  className="w-full h-full lg:h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-white">
                  <Scissors className="w-12 h-12 text-[#FACC15] mb-3" aria-hidden="true" />
                  <p className="font-display text-xl font-bold">Estética Animal Curitiba</p>
                  <p className="text-sm text-white/80 mt-1">
                    Atendimento com hora marcada, água aquecida e manejo acolhedor
                  </p>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0B0E]/90 via-[#0B0B0E]/55 to-transparent p-5 text-white">
                <p className="text-xs font-semibold text-[#FACC15]">
                  Rua Francisco Derosso, 5811 · Hora Marcada
                </p>
                <p className="text-sm sm:text-base font-medium mt-0.5">
                  Atendimento individual · Sem espera longa · Produtos hipoalergênicos
                </p>
              </div>
            </div>
          </div>

          {/* Right: Glass Service Selector List */}
          <div className="lg:col-span-6 flex flex-col justify-between glass-light rounded-2xl p-6 sm:p-8">
            <div className="divide-y divide-black/10">
              {PET_SERVICES.map((service) => {
                const isSelected = service.id === selectedServiceId;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => {
                      arcadeAudio.playMenuPop();
                      setSelectedServiceId(service.id);
                    }}
                    className={`w-full text-left py-5 first:pt-1 last:pb-1 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B0B0E] rounded-lg ${
                      isSelected ? 'opacity-100' : 'opacity-80 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2.5">
                          <span className="font-display text-sm font-bold text-[#B45309] tabular-nums">
                            {service.number}.
                          </span>
                          <h3 className="font-display text-lg font-bold text-[#0B0B0E]">
                            {service.title}
                          </h3>
                        </div>
                        <p className="mt-2 text-sm text-[#3F4350] leading-relaxed">
                          {service.summary}
                        </p>
                        <p className="mt-2.5 text-xs font-medium text-[#555966]">
                          {service.highlights.join(' · ')}
                        </p>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`mt-1 w-6 h-6 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                          isSelected
                            ? 'bg-[#0B0B0E] border-[#0B0B0E] text-[#FACC15] glow-gold-sm'
                            : 'border-black/20 bg-white/60 text-transparent'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Video directly above PlayFul Pets — Pacote Pequeno Plans */}
        <div className="mt-12 rounded-2xl overflow-hidden bg-[#0B0B0E] border border-[#FACC15]/40 glow-gold">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 relative min-h-[240px] sm:min-h-[320px] bg-black">
              <video
                src={MEDIA_ASSETS.plansVideoUrl}
                autoPlay
                muted
                loop
                playsInline
                controls
                aria-label="Vídeo de apresentação dos pacotes de Estética Animal PlayFul Pets Brasil"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-center text-white glass-dark border-0">
              <p className="text-xs font-semibold text-[#FACC15] tracking-wide">
                Pacotes Mensais · Porte Pequeno
              </p>
              <h3
                className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Confira os cuidados incluídos nos pacotes semanal e quinzenal
              </h3>
              <p className="mt-3 text-sm sm:text-base text-white/80 leading-relaxed">
                Horário fixo às segundas e terças-feiras para manter seu pet sempre cheiroso,
                hidratado e adaptado sem estresse.
              </p>
            </div>
          </div>
        </div>

        {/* PlayFul Pets — Pacote Pequeno Plans & Policies */}
        <div className="mt-8 rounded-3xl bg-[#0B0B0E] text-white p-6 sm:p-10 border border-[#FACC15]/30 glow-gold relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 right-10 w-72 h-72 rounded-full bg-[#FACC15]/15 blur-3xl"
          />

          <div className="relative">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-8 border-b border-white/15">
              <div>
                <p className="text-xs sm:text-sm font-semibold text-[#FACC15] tracking-wide">
                  Planos de Estética Animal · Segunda e Terça-feira
                </p>
                <h3
                  className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-white"
                  style={{ textWrap: 'balance' }}
                >
                  PlayFul Pets — Pacote Pequeno
                </h3>
                <p className="mt-2 text-sm text-white/80 max-w-2xl">
                  Pacotes com horário fixo semanal ou quinzenal para manter a higiene, pelagem e
                  bem-estar do seu pet de porte pequeno sempre em dia.
                </p>
              </div>
              <p className="text-xs font-medium text-[#FACC15] whitespace-nowrap">
                Validade de uso: 30 dias · Orçamento válido por 30 dias
              </p>
            </div>

            {/* 2 Glass Package Cards */}
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
              {GROOMING_PACKAGES.map((pkg) => {
                const pkgUrl = buildWhatsAppUrl(
                  `Olá! Gostaria de contratar o ${pkg.name} (${pkg.sizeLabel}) por ${formatBRL(
                    pkg.price
                  )} na PlayFul Pets Brasil.`
                );
                return (
                  <article
                    key={pkg.id}
                    className="glass-dark rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-xs font-semibold text-[#FACC15]">
                            {pkg.tag} · {pkg.sizeLabel}
                          </p>
                          <h4 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white">
                            {pkg.name} (porte pequeno)
                          </h4>
                        </div>
                        <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#FACC15] tabular-nums whitespace-nowrap">
                          {formatBRL(pkg.price)}
                        </p>
                      </div>

                      <ul className="mt-5 space-y-2.5">
                        {pkg.includes.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2.5 text-sm sm:text-base text-white/90"
                          >
                            <Check
                              className="w-4 h-4 text-[#FACC15] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <p className="mt-4 pt-4 border-t border-white/15 text-xs sm:text-sm text-white/80 leading-relaxed">
                        {pkg.bodyClipInfo}
                      </p>
                    </div>

                    <div className="mt-6">
                      <a
                        href={pkgUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onMouseEnter={() => arcadeAudio.playHoverBlip()}
                        onClick={() => arcadeAudio.playLevelUp()}
                        className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 rounded-xl btn-glow-yellow text-sm sm:text-base whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>
                          Contratar {pkg.name} ({formatBRL(pkg.price)})
                        </span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Package Rules & Policies in Transparent Glass Blocks */}
            <div className="mt-8 glass-dark rounded-2xl divide-y divide-white/10">
              {PACKAGE_POLICIES.map((policy) => {
                const isOpen = openPolicyId === policy.id;
                return (
                  <div key={policy.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => togglePolicy(policy.id)}
                      onMouseEnter={() => arcadeAudio.playHoverBlip()}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/[0.04] transition-colors first:rounded-t-2xl last:rounded-b-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FACC15]"
                    >
                      <span className="font-display text-sm sm:text-base font-bold text-[#FACC15]">
                        {policy.title}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#FACC15] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 pt-0 space-y-2 text-xs sm:text-sm text-white/85 leading-relaxed">
                        {policy.items.map((line) => (
                          <p key={line}>• {line}</p>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs sm:text-sm text-white/80">
              <p>Orçamento válido por 30 dias a contar da data do envio. Dúvidas estamos à disposição!</p>
              <a
                href={buildWhatsAppUrl(
                  'Olá! Tenho dúvidas sobre os pacotes de Estética Animal (Porte Pequeno) da PlayFul Pets Brasil.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => arcadeAudio.playHoverBlip()}
                onClick={() => arcadeAudio.playLevelUp()}
                className="inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 rounded-lg btn-glow-outline text-xs sm:text-sm whitespace-nowrap self-start sm:self-auto"
              >
                <span>Tirar Dúvidas no WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Quick Booking Bar with Pet Size Selector */}
        <div className="mt-8 glass-light text-[#0B0B0E] rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <p className="text-xs font-bold text-[#B45309]">
              Agendamento Avulso com Hora Marcada via WhatsApp
            </p>
            <p className="font-display text-lg sm:text-xl font-bold mt-1 text-[#0B0B0E]">
              Serviço selecionado: {selectedService.title}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xs sm:text-sm font-semibold text-[#0B0B0E] whitespace-nowrap">
                Porte do pet:
              </span>
              <div
                role="group"
                aria-label="Selecionar porte do pet"
                className="inline-flex items-center p-1 rounded-lg bg-black/5 border border-black/15"
              >
                {PET_SIZES.map((size) => {
                  const active = petSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => {
                        arcadeAudio.playMenuPop();
                        setPetSize(size);
                      }}
                      className={`min-h-[34px] px-3 py-1 rounded-md text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B0B0E] ${
                        active
                          ? 'btn-glow-dark'
                          : 'text-[#0B0B0E] hover:bg-black/10'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => arcadeAudio.playHoverBlip()}
              onClick={() => arcadeAudio.playLevelUp()}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-xl btn-glow-yellow text-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B0B0E]"
            >
              <CalendarCheck className="w-4 h-4" aria-hidden="true" />
              <span>Agendar Horário no WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
