import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/storeData';
import { arcadeAudio } from '../utils/arcadeAudio';
import { FloatingParticles } from './FloatingParticles';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const toggleFaq = (id: string) => {
    arcadeAudio.playMenuPop();
    setOpenId((curr) => (curr === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="relative overflow-hidden py-16 sm:py-20 bg-gradient-to-b from-[#F4F4F6] to-[#EAECEF] border-b border-slate-200"
    >
      <FloatingParticles color="black" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-1/4 w-96 h-96 rounded-full bg-[#FACC15]/16 blur-3xl"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs sm:text-sm font-semibold text-[#B45309] tracking-wide">
            Tire suas dúvidas
          </p>
          <h2
            className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B0B0E] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Perguntas Frequentes
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#4A4E5A]">
            Tudo o que você precisa saber sobre nossa estética com hora marcada, atendimento para
            pets especiais, entregas em Curitiba e farmácia veterinária.
          </p>
        </div>

        <div className="mt-10 glass-light rounded-2xl divide-y divide-black/10">
          {FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => toggleFaq(item.id)}
                  onMouseEnter={() => arcadeAudio.playHoverBlip()}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/50 transition-colors first:rounded-t-2xl last:rounded-b-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0B0B0E]"
                >
                  <span className="font-display text-base sm:text-lg font-bold text-[#0B0B0E]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#0B0B0E] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="px-6 pb-5 pt-0 text-sm sm:text-base text-[#3F4350] leading-relaxed"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
