import { useState } from 'react';
import { ExternalLink, Instagram, PawPrint, Play } from 'lucide-react';
import { BRAND_INFO, INSTAGRAM_REELS, MEDIA_ASSETS } from '../data/storeData';
import { arcadeAudio } from '../utils/arcadeAudio';

export function InstagramReelsSection() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [bannerError, setBannerError] = useState(false);

  return (
    <section
      id="instagram"
      className="relative overflow-hidden py-16 sm:py-20 bg-[#0B0B0E] text-white border-b border-white/10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-12 w-96 h-96 rounded-full bg-[#FACC15]/12 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Glowing Showcase Image directly above Instagram Section */}
        {!bannerError && (
          <div className="mb-12 rounded-2xl overflow-hidden border border-[#FACC15]/50 glow-gold bg-[#141419]">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 relative min-h-[240px] sm:min-h-[320px]">
                <img
                  src={MEDIA_ASSETS.instagramBannerImageUrl}
                  alt="PlayFul Pets Brasil momentos de carinho, acolhimento e cuidados no Instagram"
                  referrerPolicy="no-referrer"
                  onError={() => setBannerError(true)}
                  className="w-full h-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#FACC15]/30"
                />
              </div>
              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-center glass-dark border-0">
                <p className="text-xs font-semibold text-[#FACC15] tracking-wide">
                  Comunidade {BRAND_INFO.instagramHandle}
                </p>
                <h3
                  className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white leading-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Acompanhe nossa rotina sem pressa no Instagram
                </h3>
                <p className="mt-3 text-sm sm:text-base text-white/80 leading-relaxed">
                  Compartilhamos diariamente bastidores do banho com hora marcada, dicas de
                  nutrição saudável e a evolução dos nossos amigos especiais.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Profile Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 pb-8 border-b border-white/15">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-[#FACC15] text-[#0B0B0E] flex items-center justify-center shrink-0 border-2 border-[#FACC15] glow-gold-sm">
              <PawPrint className="w-7 h-7" aria-hidden="true" />
            </div>
            <div>
              <p className="font-display text-xl sm:text-2xl font-bold text-white">
                {BRAND_INFO.name}
              </p>
              <p className="text-sm text-[#FACC15] font-medium">
                {BRAND_INFO.instagramHandle} · Bastidores, dicas e pets da semana
              </p>
            </div>
          </div>

          <a
            href={BRAND_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => arcadeAudio.playHoverBlip()}
            onClick={() => arcadeAudio.playMenuPop()}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl btn-glow-yellow text-sm whitespace-nowrap shrink-0 self-start sm:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Instagram className="w-4 h-4" aria-hidden="true" />
            <span>Seguir no Instagram</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Horizontal 9:16 Vertical Reels Carousel / Grid */}
        <div className="mt-10 flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory lg:grid lg:grid-cols-4 lg:overflow-visible lg:pb-0">
          {INSTAGRAM_REELS.map((reel) => {
            const imgFailed = failedImages[reel.id];
            return (
              <a
                key={reel.id}
                href={reel.url}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => arcadeAudio.playHoverBlip()}
                onClick={() => arcadeAudio.playMenuPop()}
                className="group relative flex-none w-[240px] sm:w-[260px] lg:w-auto aspect-[9/16] rounded-2xl overflow-hidden border border-[#FACC15]/25 bg-[#141419] snap-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
              >
                {!imgFailed ? (
                  <img
                    src={reel.image}
                    alt={reel.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [reel.id]: true }))
                    }
                    className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#1F1F27] to-[#0B0B0E]">
                    <Instagram className="w-10 h-10 text-[#FACC15] mb-3" aria-hidden="true" />
                    <p className="font-display text-base font-bold text-white">{reel.topic}</p>
                  </div>
                )}

                {/* Contrast Scrim */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B0B0E]/95 via-[#0B0B0E]/25 to-transparent"
                />

                {/* Center Animated Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-14 h-14 rounded-full btn-glow-yellow flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
                    <Play className="w-6 h-6 fill-[#0B0B0E] ml-0.5" aria-hidden="true" />
                  </span>
                </div>

                {/* Bottom Unboxed Metadata & Title */}
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="text-xs font-medium text-[#FACC15]">
                    {reel.topic} · {reel.duration}
                  </p>
                  <p className="mt-1 font-display text-sm sm:text-base font-bold text-white leading-snug">
                    {reel.title}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
