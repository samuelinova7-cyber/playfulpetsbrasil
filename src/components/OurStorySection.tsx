import { useState } from 'react';
import { HeartHandshake } from 'lucide-react';
import { MEDIA_ASSETS, STORY_CHAPTERS } from '../data/storeData';
import { FloatingParticles } from './FloatingParticles';

export function OurStorySection() {
  const [videoError, setVideoError] = useState(false);

  return (
    <section
      id="nossa-historia"
      className="relative overflow-hidden py-16 sm:py-20 bg-gradient-to-b from-[#F4F4F6] to-[#EBECEF] border-b border-slate-200"
    >
      <FloatingParticles color="black" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-10 w-80 h-80 rounded-full bg-[#FACC15]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-10 w-80 h-80 rounded-full bg-[#FACC15]/15 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Video Showcase directly above Nossa História */}
        <div className="rounded-2xl overflow-hidden bg-[#0B0B0E] border border-[#FACC15]/40 glow-gold">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[340px] bg-black">
              {!videoError ? (
                <video
                  src={MEDIA_ASSETS.storyVideoUrl}
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-label="Vídeo institucional Nossa História: pets em movimento e logotipo PlayFul Pets Brasil iluminado"
                  onError={() => setVideoError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-white">
                  <HeartHandshake className="w-12 h-12 text-[#FACC15] mb-3" aria-hidden="true" />
                  <p className="font-display text-xl font-bold">O Legado do Snoop</p>
                </div>
              )}
            </div>

            <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-center text-white glass-dark border-0">
              <p className="text-xs sm:text-sm font-semibold text-[#FACC15] tracking-wide">
                Nossa História
              </p>
              <h2
                className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight"
                style={{ textWrap: 'balance' }}
              >
                O Legado do Snoop e o Cuidado Sem Pressa
              </h2>
              <p className="mt-4 text-sm sm:text-base text-white/85 leading-relaxed">
                Cada detalhe da PlayFul Pets Brasil nasceu de uma vivência real dentro da nossa
                família: provar que pets idosos, sensíveis ou agitados não são difíceis — eles
                apenas merecem tempo, respeito e vínculo verdadeiro.
              </p>
            </div>
          </div>
        </div>

        {/* 4 Editorial Story Chapters in Frosted Glass */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {STORY_CHAPTERS.map((chapter) => (
            <article
              key={chapter.id}
              className="glass-light rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#0B0B0E] text-[#FACC15] font-display text-sm font-bold tabular-nums shrink-0 glow-gold-sm">
                    {chapter.number}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#0B0B0E]">
                    {chapter.title}
                  </h3>
                </div>
                <p className="mt-4 text-sm sm:text-base text-[#3F4350] leading-relaxed">
                  {chapter.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
