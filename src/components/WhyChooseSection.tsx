import { DIFFERENTIATORS, STRATEGIC_IDENTITY } from '../data/storeData';
import { FloatingParticles } from './FloatingParticles';

export function WhyChooseSection() {
  return (
    <section
      id="diferenciais"
      className="relative overflow-hidden py-16 sm:py-20 bg-gradient-to-b from-[#F4F4F6] to-[#EAECEF] border-b border-slate-200"
    >
      <FloatingParticles color="black" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 -left-24 w-96 h-96 rounded-full bg-[#FACC15]/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 -right-24 w-96 h-96 rounded-full bg-[#FACC15]/18 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Part 1: Por que escolher a PlayFul Pets Brasil? */}
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-semibold text-[#B45309] tracking-wide">
            Diferenciais Reais
          </p>
          <h2
            className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B0B0E] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Por que escolher a PlayFul Pets Brasil?
          </h2>
          <p className="mt-3 text-base text-[#4A4E5A] leading-relaxed">
            Unimos acolhimento humano, manejo paciente e conhecimento técnico em saúde e nutrição
            para cuidar do seu pet sem pressa.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DIFFERENTIATORS.map((item, idx) => (
            <article
              key={item.id}
              className={`glass-light rounded-2xl p-6 sm:p-7 flex flex-col justify-between ${
                idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div>
                <span className="inline-flex items-center justify-center px-3 py-1 rounded-md bg-[#0B0B0E] text-[#FACC15] font-display text-xs font-bold tabular-nums glow-gold-sm">
                  {item.number}
                </span>
                <h3 className="mt-4 font-display text-lg sm:text-xl font-bold text-[#0B0B0E] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-[#3F4350] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Part 2: Identidade Estratégica (O Coração da Marca) */}
        <div className="mt-16 pt-14 border-t border-black/10">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-semibold text-[#B45309] tracking-wide">
              O Coração da Marca
            </p>
            <h2
              className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0B0B0E] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Identidade Estratégica
            </h2>
          </div>

          {/* Propósito, Missão, Visão in Dark Frosted Glass */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {[
              STRATEGIC_IDENTITY.proposito,
              STRATEGIC_IDENTITY.missao,
              STRATEGIC_IDENTITY.visao,
            ].map((pillar) => (
              <div
                key={pillar.label}
                className="bg-[#0B0B0E]/92 backdrop-blur-md text-white rounded-2xl p-6 sm:p-7 border border-[#FACC15]/25 glow-gold"
              >
                <p className="text-xs font-bold text-[#FACC15] tracking-wide">
                  {pillar.label}
                </p>
                <p className="mt-3 text-sm sm:text-base text-white/90 leading-relaxed">
                  {pillar.text}
                </p>
              </div>
            ))}
          </div>

          {/* Valores (Nossos pilares inegociáveis) in Glass */}
          <div className="mt-8 glass-light rounded-2xl p-6 sm:p-8">
            <h3 className="font-display text-lg font-bold text-[#0B0B0E]">
              Valores — Nossos pilares inegociáveis
            </h3>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-black/10">
              {STRATEGIC_IDENTITY.valores.map((val) => (
                <div
                  key={val.title}
                  className="pt-4 sm:pt-0 sm:pl-5 first:pt-0 first:sm:pl-0"
                >
                  <p className="font-display text-sm font-bold text-[#0B0B0E]">
                    {val.title}
                  </p>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#3F4350] leading-relaxed">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
