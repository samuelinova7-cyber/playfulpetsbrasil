import { ExternalLink, Star } from 'lucide-react';
import { BRAND_INFO, GOOGLE_REVIEWS } from '../data/storeData';
import { arcadeAudio } from '../utils/arcadeAudio';
import { FloatingParticles } from './FloatingParticles';

export function ReviewsSection() {
  return (
    <section
      id="avaliacoes"
      className="relative overflow-hidden py-16 sm:py-20 bg-gradient-to-b from-white via-[#F9F9FB] to-white border-b border-slate-200"
    >
      <FloatingParticles color="black" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-20 w-80 h-80 rounded-full bg-[#FACC15]/15 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with 4.9 / 5.0 Score & Google CTA */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-8 border-b border-slate-200">
          <div>
            <p className="text-xs sm:text-sm font-semibold text-[#B45309] tracking-wide">
              Prova Social · Avaliações no Google
            </p>
            <div className="mt-2 flex flex-wrap items-baseline gap-4">
              <span className="font-display text-4xl sm:text-5xl font-extrabold text-[#0B0B0E] tabular-nums">
                4.9 / 5.0
              </span>
              <div className="flex items-center gap-1" aria-label="Avaliação 5 de 5 estrelas">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="w-5 h-5 fill-[#FACC15] text-[#EAB308]"
                    aria-hidden="true"
                  />
                ))}
              </div>
            </div>
            <p className="mt-2 text-sm sm:text-base text-[#4A4E5A]">
              Baseado nas avaliações de clientes no Google na Rua Francisco Derosso, 5811.
            </p>
          </div>

          <a
            href={BRAND_INFO.googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => arcadeAudio.playHoverBlip()}
            onClick={() => arcadeAudio.playMenuPop()}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl btn-glow-dark text-sm whitespace-nowrap shrink-0 self-start md:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B0B0E]"
          >
            <span>Avaliar no Google</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* 3-Column Glass Testimonials */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {GOOGLE_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between glass-light rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center gap-1" aria-label={`${review.rating} estrelas`}>
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-[#FACC15] text-[#EAB308]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-4 text-sm sm:text-base text-[#111115] leading-relaxed">
                  “{review.text}”
                </p>
              </div>

              <footer className="mt-6 pt-4 border-t border-black/10">
                <p className="font-display text-sm font-bold text-[#0B0B0E]">
                  {review.author}
                </p>
                <p className="text-xs text-[#555966] mt-0.5">
                  {review.petInfo} · {review.dateLabel}
                </p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
