import { useState } from 'react';
import { ExternalLink, Instagram, PawPrint, Volume2, VolumeX } from 'lucide-react';
import { BRAND_INFO, INSTAGRAM_REELS, MEDIA_ASSETS } from '../data/storeData';
import { arcadeAudio } from '../utils/arcadeAudio';
import { FloatingParticles } from './FloatingParticles';

export function InstagramReelsSection() {
  const [failedVideos, setFailedVideos] = useState<Record<string, boolean>>({});
  const [unmutedId, setUnmutedId] = useState<string | null>(null);
  const [bannerError, setBannerError] = useState(false);

  const toggleMute = (id: string) => {
    arcadeAudio.playMenuPop();
    setUnmutedId((curr) => (curr === id ? null : id));
  };

  return (
    <section
      id="instagram"
      className="relative overflow-hidden py-16 sm:py-20 bg-[#0B0B0E] text-white border-b border-white/10"
    >
      {/* White floating particles on black background */}
      <FloatingParticles color="white" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-12 w-96 h-96 rounded-full bg-[#FACC15]/12 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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

        {/* 8 Real Vertical 9:16 Instagram Reels Videos */}
        <div className="mt-10 flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory xl:grid xl:grid-cols-4 xl:overflow-visible xl:pb-0">
          {INSTAGRAM_REELS.map((reel) => {
            const videoFailed = failedVideos[reel.id];
            const isMuted = unmutedId !== reel.id;

            return (
              <div
                key={reel.id}
                className="group relative flex-none w-[240px] sm:w-[260px] xl:w-auto aspect-[9/16] rounded-2xl overflow-hidden border border-[#FACC15]/35 bg-[#141419] glow-gold snap-start"
              >
                {!videoFailed ? (
                  <video
                    src={reel.videoUrl}
                    poster={reel.posterImage}
                    autoPlay
                    muted={isMuted}
                    loop
                    playsInline
                    aria-label={reel.imageAlt}
                    onError={() =>
                      setFailedVideos((prev) => ({ ...prev, [reel.id]: true }))
                    }
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <img
                    src={reel.posterImage}
                    alt={reel.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                )}

                {/* Bottom Contrast Scrim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0B0B0E]/95 via-[#0B0B0E]/55 to-transparent"
                />

                {/* Top-Right Audio Toggle */}
                <button
                  type="button"
                  onClick={() => toggleMute(reel.id)}
                  onMouseEnter={() => arcadeAudio.playHoverBlip()}
                  aria-label={isMuted ? `Ativar som do vídeo ${reel.title}` : `Silenciar vídeo ${reel.title}`}
                  className="absolute top-3.5 right-3.5 z-20 inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-full btn-glow-outline text-xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
                >
                  {isMuted ? (
                    <>
                      <VolumeX className="w-3.5 h-3.5 text-[#FACC15]" aria-hidden="true" />
                      <span>Som</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5 text-[#FACC15]" aria-hidden="true" />
                      <span>Ativo</span>
                    </>
                  )}
                </button>

                {/* Bottom Metadata, Title & Direct Instagram Link */}
                <div className="absolute inset-x-0 bottom-0 z-20 p-4 sm:p-5">
                  <p className="text-xs font-medium text-[#FACC15]">
                    {reel.topic} · {reel.duration}
                  </p>
                  <p className="mt-1 font-display text-sm sm:text-base font-bold text-white leading-snug">
                    {reel.title}
                  </p>
                  <a
                    href={reel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => arcadeAudio.playHoverBlip()}
                    onClick={() => arcadeAudio.playMenuPop()}
                    className="mt-3 inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1.5 rounded-lg btn-glow-yellow text-xs whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Ver no Instagram</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
