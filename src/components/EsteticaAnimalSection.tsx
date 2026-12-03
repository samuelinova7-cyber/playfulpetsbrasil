import { useState } from 'react';
import {
  CalendarCheck,
  Check,
  ChevronDown,
  Clock,
  Lightbulb,
  MessageCircle,
  Scissors,
  Sparkles,
} from 'lucide-react';
import {
  BATH_COMBO_EXTRAS,
  buildWhatsAppUrl,
  formatBRL,
  GROOMING_PACKAGES,
  MEDIA_ASSETS,
  PACKAGE_POLICIES,
  PET_SERVICES,
  SINGLE_BATH_PRICING,
  SMALL_DOG_GROOMING,
  STANDALONE_NO_BATH_SERVICES,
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

        {/* Valores de Banhos Avulsos */}
        <div className="mt-12 glass-light rounded-3xl p-6 sm:p-8 lg:p-10 text-[#0B0B0E]">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 pb-6 border-b border-black/10">
            <div>
              <p className="text-xs sm:text-sm font-semibold text-[#B45309] tracking-wide">
                Tabela de Banhos · Por Peso e Tipo de Pelagem
              </p>
              <h3
                className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#0B0B0E]"
                style={{ textWrap: 'balance' }}
              >
                {SINGLE_BATH_PRICING.title}
              </h3>
            </div>
            <p className="text-xs sm:text-sm font-medium text-[#3F4350] max-w-xl leading-relaxed">
              <strong className="text-[#0B0B0E]">Incluso em todos os portes:</strong>{' '}
              {SINGLE_BATH_PRICING.includedSummary}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {SINGLE_BATH_PRICING.tiers.map((tier) => {
              const tierBookingUrl = buildWhatsAppUrl(
                `Olá! Gostaria de agendar um Banho Avulso (${tier.sizeLabel} — ${tier.weightLabel}) na PlayFul Pets Brasil.`
              );
              return (
                <article
                  key={tier.id}
                  className="rounded-2xl bg-white/80 backdrop-blur-md border border-black/10 p-5 sm:p-6 flex flex-col justify-between shadow-sm hover:border-[#FACC15] transition-colors"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#B45309]">
                      {tier.sizeLabel} · {tier.weightLabel}
                    </p>
                    <h4 className="mt-1 font-display text-xl font-bold text-[#0B0B0E]">
                      Banho {tier.weightLabel}
                    </h4>

                    <div className="mt-4 divide-y divide-black/10">
                      {tier.options.map((opt) => (
                        <div key={opt.id} className="py-3 first:pt-1 last:pb-1">
                          <div className="flex items-baseline justify-between gap-3">
                            <span className="font-display text-sm sm:text-base font-bold text-[#0B0B0E]">
                              {opt.coatLabel}
                            </span>
                            <span className="font-display text-lg font-extrabold text-[#0B0B0E] tabular-nums whitespace-nowrap">
                              {formatBRL(opt.price)}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-[#4A4E5A] leading-relaxed">
                            {opt.breeds}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <a
                    href={tierBookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => arcadeAudio.playHoverBlip()}
                    onClick={() => arcadeAudio.playLevelUp()}
                    className="mt-5 w-full inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2.5 rounded-xl btn-glow-yellow text-xs sm:text-sm whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B0B0E]"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Agendar Banho ({tier.weightLabel})</span>
                  </a>
                </article>
              );
            })}
          </div>

          {/* A partir de 26kg CTA */}
          <div className="mt-6 rounded-2xl bg-[#FACC15]/20 border border-[#FACC15]/70 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="font-display text-sm sm:text-base font-bold text-[#0B0B0E]">
              {SINGLE_BATH_PRICING.largeDogPrompt}
            </p>
            <a
              href={buildWhatsAppUrl(
                'Olá! Gostaria de orçar um Banho Avulso para meu pet com 26kg ou mais na PlayFul Pets Brasil.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => arcadeAudio.playHoverBlip()}
              onClick={() => arcadeAudio.playLevelUp()}
              className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 rounded-xl btn-glow-green text-xs sm:text-sm whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Orçar no WhatsApp (26kg+)</span>
            </a>
          </div>
        </div>

        {/* Serviços extras no combo com banho */}
        <div className="mt-8 glass-light rounded-3xl p-6 sm:p-8 lg:p-10 text-[#0B0B0E]">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-6 border-b border-black/10">
            <div>
              <p className="text-xs sm:text-sm font-semibold text-[#B45309] tracking-wide">
                Adicionais Especiais · Combo com Banho
              </p>
              <h3
                className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#0B0B0E]"
                style={{ textWrap: 'balance' }}
              >
                {BATH_COMBO_EXTRAS.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#3F4350]">
                {BATH_COMBO_EXTRAS.subtitle}
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(
                'Olá! Gostaria de agendar um Banho com serviços extras no combo (Tosa Higiênica, Hidratação, Subpelo ou Personalização) na PlayFul Pets Brasil.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => arcadeAudio.playHoverBlip()}
              onClick={() => arcadeAudio.playLevelUp()}
              className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2.5 rounded-xl btn-glow-dark text-xs sm:text-sm whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Montar Combo no WhatsApp</span>
            </a>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {BATH_COMBO_EXTRAS.items.map((extra) => (
              <article
                key={extra.id}
                className="rounded-2xl bg-white/80 backdrop-blur-md border border-black/10 p-5 flex flex-col justify-between shadow-sm"
              >
                <div>
                  <h4 className="font-display text-lg font-bold text-[#0B0B0E]">
                    {extra.title}
                  </h4>
                  {extra.description && (
                    <p className="mt-1.5 text-xs sm:text-sm text-[#4A4E5A] leading-relaxed">
                      {extra.description}
                    </p>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-black/10">
                  {extra.uniformPrice !== undefined && (
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-semibold text-[#555966]">
                        {extra.uniformLabel}
                      </span>
                      <span className="font-display text-lg font-extrabold text-[#0B0B0E] tabular-nums">
                        {formatBRL(extra.uniformPrice)}
                      </span>
                    </div>
                  )}

                  {extra.sizePrices && (
                    <div className="grid grid-cols-3 gap-2 text-center">
                      {extra.sizePrices.map((sp) => (
                        <div
                          key={sp.size}
                          className="rounded-lg bg-[#F7F7F8] border border-black/10 py-1.5 px-2"
                        >
                          <p className="text-[11px] font-semibold text-[#555966]">
                            Porte {sp.size}
                          </p>
                          <p className="font-display text-sm font-extrabold text-[#0B0B0E] tabular-nums">
                            {formatBRL(sp.price)}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {extra.evaluationOnly && (
                    <p className="text-xs sm:text-sm font-bold text-[#B45309]">
                      {extra.evaluationOnly}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Serviços Avulsos sem Banho */}
        <div className="mt-8 glass-light rounded-3xl p-6 sm:p-8 lg:p-10 text-[#0B0B0E]">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-6 border-b border-black/10">
            <div>
              <p className="text-xs sm:text-sm font-semibold text-[#B45309] tracking-wide">
                Atendimento Pontual · Sem Banho
              </p>
              <h3
                className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#0B0B0E]"
                style={{ textWrap: 'balance' }}
              >
                {STANDALONE_NO_BATH_SERVICES.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#3F4350]">
                {STANDALONE_NO_BATH_SERVICES.subtitle}
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(
                'Olá! Gostaria de agendar um Serviço Avulso sem Banho (Corte de Unha, Tosa Higiênica ou Personalização) na PlayFul Pets Brasil.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => arcadeAudio.playHoverBlip()}
              onClick={() => arcadeAudio.playLevelUp()}
              className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2.5 rounded-xl btn-glow-yellow text-xs sm:text-sm whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Agendar Serviço sem Banho</span>
            </a>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
            {STANDALONE_NO_BATH_SERVICES.items.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl bg-white/80 backdrop-blur-md border border-black/10 p-5 sm:p-6 flex flex-col justify-between shadow-sm"
              >
                <div>
                  <h4 className="font-display text-lg font-bold text-[#0B0B0E]">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#4A4E5A] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-black/10">
                  {item.uniformPrice !== undefined && (
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs sm:text-sm font-semibold text-[#555966]">
                        {item.uniformLabel}
                      </span>
                      <span className="font-display text-xl font-extrabold text-[#0B0B0E] tabular-nums">
                        {formatBRL(item.uniformPrice)}
                      </span>
                    </div>
                  )}

                  {item.tierPrices && (
                    <div
                      className={`grid gap-2.5 text-center ${
                        item.tierPrices.length === 2 ? 'grid-cols-2' : 'grid-cols-3'
                      }`}
                    >
                      {item.tierPrices.map((tp) => (
                        <div
                          key={tp.label}
                          className="rounded-lg bg-[#F7F7F8] border border-black/10 py-2 px-2.5"
                        >
                          <p className="text-xs font-semibold text-[#555966]">{tp.label}</p>
                          <p className="font-display text-base font-extrabold text-[#0B0B0E] tabular-nums">
                            {formatBRL(tp.price)}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-6 rounded-2xl bg-[#FACC15]/20 border border-[#FACC15]/70 p-4 sm:p-5 flex items-start gap-3">
            <Lightbulb className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs sm:text-sm font-semibold text-[#0B0B0E] leading-relaxed">
              * {STANDALONE_NO_BATH_SERVICES.requirementNote}
            </p>
          </div>
        </div>

        {/* Banho & Tosa para Porte Pequeno até 10kg */}
        <div className="mt-12 glass-light rounded-3xl p-6 sm:p-8 lg:p-10 text-[#0B0B0E]">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-6 border-b border-black/10">
            <div>
              <p className="text-xs sm:text-sm font-semibold text-[#B45309] tracking-wide">
                Tabela Avulsa · Porte Pequeno (até 10kg)
              </p>
              <h3
                className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#0B0B0E]"
                style={{ textWrap: 'balance' }}
              >
                {SMALL_DOG_GROOMING.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#3F4350]">
                {SMALL_DOG_GROOMING.subtitle}
              </p>
            </div>
            <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0B0B0E] bg-[#FACC15]/30 border border-[#FACC15] px-3.5 py-2 rounded-xl whitespace-nowrap self-start md:self-auto">
              <Clock className="w-4 h-4 text-[#B45309] shrink-0" aria-hidden="true" />
              <span>{SMALL_DOG_GROOMING.waitFee}</span>
            </p>
          </div>

          {/* 3 Haircut Tier Cards */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            {SMALL_DOG_GROOMING.options.map((opt) => {
              const optWhatsApp = buildWhatsAppUrl(
                `Olá! Gostaria de agendar Banho & Tosa para Porte Pequeno até 10kg — Opção: ${opt.name} (${formatBRL(
                  opt.price
                )}) na PlayFul Pets Brasil.`
              );
              return (
                <article
                  key={opt.id}
                  className="rounded-2xl bg-white/75 backdrop-blur-md border border-black/10 p-5 sm:p-6 flex flex-col justify-between shadow-sm hover:border-[#FACC15] transition-colors"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="font-display text-lg font-bold text-[#0B0B0E] leading-snug">
                        {opt.name}
                      </h4>
                      <span className="font-display text-2xl font-extrabold text-[#0B0B0E] tabular-nums whitespace-nowrap">
                        {formatBRL(opt.price)}
                      </span>
                    </div>
                    <p className="mt-2.5 text-xs sm:text-sm text-[#3F4350] leading-relaxed">
                      {opt.description}
                    </p>
                  </div>

                  <a
                    href={optWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => arcadeAudio.playHoverBlip()}
                    onClick={() => arcadeAudio.playLevelUp()}
                    className="mt-5 w-full inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2.5 rounded-xl btn-glow-yellow text-xs sm:text-sm whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B0B0E]"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Agendar {opt.name.split(' ')[0]}</span>
                  </a>
                </article>
              );
            })}
          </div>

          {/* Importante saber & Idade mínima */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl bg-white/70 border border-black/10 p-5">
              <p className="inline-flex items-center gap-2 font-display text-sm sm:text-base font-bold text-[#0B0B0E]">
                <Lightbulb className="w-4 h-4 text-[#B45309] shrink-0" aria-hidden="true" />
                <span>Importante saber</span>
              </p>
              <ul className="mt-3 space-y-2 text-xs sm:text-sm text-[#3F4350] leading-relaxed">
                {SMALL_DOG_GROOMING.importantNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-white/70 border border-black/10 p-5">
              <p className="inline-flex items-center gap-2 font-display text-sm sm:text-base font-bold text-[#0B0B0E]">
                <Scissors className="w-4 h-4 text-[#B45309] shrink-0" aria-hidden="true" />
                <span>Idade mínima</span>
              </p>
              <ul className="mt-3 space-y-2 text-xs sm:text-sm text-[#3F4350] leading-relaxed">
                {SMALL_DOG_GROOMING.minimumAges.map((age) => (
                  <li key={age} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{age}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Caring Message */}
          <div className="mt-5 rounded-2xl bg-[#FACC15]/20 border border-[#FACC15]/60 p-4 sm:p-5 flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs sm:text-sm font-medium text-[#0B0B0E] leading-relaxed">
              {SMALL_DOG_GROOMING.careMessage}
            </p>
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
