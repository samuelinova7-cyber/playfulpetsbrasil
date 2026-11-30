import { Camera, CheckCircle2, ExternalLink, MessageCircle, Star, Ticket } from 'lucide-react';
import { BRAND_INFO, buildWhatsAppUrl, MEDIA_ASSETS } from '../data/storeData';
import { arcadeAudio } from '../utils/arcadeAudio';
import { FloatingParticles } from './FloatingParticles';

interface CouponSectionProps {
  couponApplied: boolean;
  onApplyCoupon: () => void;
}

export function CouponSection({ couponApplied, onApplyCoupon }: CouponSectionProps) {
  const whatsappProofUrl = buildWhatsAppUrl(
    'Olá, PlayFul Pets Brasil! Já fiz minha avaliação 5 estrelas com comentário detalhado e foto do serviço no Google. Gostaria de validar meu cupom de desconto PLAYFUL5 para minha compra no site!'
  );

  return (
    <section
      id="cupom-desconto"
      className="relative overflow-hidden py-16 sm:py-20 bg-gradient-to-b from-white via-[#F9F9FB] to-white border-b border-slate-200"
    >
      <FloatingParticles color="black" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/3 w-96 h-96 rounded-full bg-[#FACC15]/20 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl overflow-hidden border border-[#FACC15]/45 bg-[#0B0B0E] text-white glow-gold">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Video */}
            <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[360px] bg-black">
              <video
                src={MEDIA_ASSETS.couponVideoUrl}
                autoPlay
                muted
                loop
                playsInline
                aria-label="Vídeo promocional do cupom de desconto PlayFul Pets Brasil"
                className="w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#FACC15]/25"
              />
            </div>

            {/* Right Transparent Glass Block */}
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between glass-dark border-0">
              <div>
                <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#FACC15] tracking-wide">
                  <Ticket className="w-4 h-4" aria-hidden="true" />
                  <span>Cupom de Desconto · Antes da Compra Online</span>
                </p>

                <h2
                  className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Ganhe Cupom de Desconto com sua Avaliação 5 Estrelas
                </h2>

                <p className="mt-3 text-sm sm:text-base text-white/85 leading-relaxed max-w-2xl">
                  Antes de fazer sua compra online aqui no site, deixe uma avaliação{' '}
                  <strong className="text-[#FACC15]">5 estrelas</strong> no Google contando com
                  detalhes como foi o atendimento e adicione uma{' '}
                  <strong className="text-[#FACC15]">foto do serviço</strong> para liberar seu
                  cupom de desconto exclusivo.
                </p>

                {/* 3 Clear Steps in Glass Cards */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="rounded-xl bg-white/[0.06] border border-white/15 p-3.5">
                    <div className="flex items-center gap-1.5 text-[#FACC15]">
                      <Star className="w-4 h-4 fill-[#FACC15]" aria-hidden="true" />
                      <span className="font-display text-xs font-bold">1. Nota Máxima</span>
                    </div>
                    <p className="mt-1.5 text-xs text-white/85 leading-relaxed">
                      Clique em Avaliar no Google e marque 5 estrelas.
                    </p>
                  </div>

                  <div className="rounded-xl bg-white/[0.06] border border-white/15 p-3.5">
                    <div className="flex items-center gap-1.5 text-[#FACC15]">
                      <Camera className="w-4 h-4" aria-hidden="true" />
                      <span className="font-display text-xs font-bold">2. Detalhe + Foto</span>
                    </div>
                    <p className="mt-1.5 text-xs text-white/85 leading-relaxed">
                      Escreva sobre o atendimento e anexe foto do serviço.
                    </p>
                  </div>

                  <div className="rounded-xl bg-white/[0.06] border border-white/15 p-3.5">
                    <div className="flex items-center gap-1.5 text-[#FACC15]">
                      <Ticket className="w-4 h-4" aria-hidden="true" />
                      <span className="font-display text-xs font-bold">3. Cupom PLAYFUL5</span>
                    </div>
                    <p className="mt-1.5 text-xs text-white/85 leading-relaxed">
                      Ative 5% OFF no carrinho antes de finalizar sua compra.
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 pt-6 border-t border-white/15 flex flex-wrap items-center gap-3">
                <a
                  href={BRAND_INFO.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => arcadeAudio.playHoverBlip()}
                  onClick={() => arcadeAudio.playLevelUp()}
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-xl btn-glow-yellow text-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Star className="w-4 h-4 fill-current" aria-hidden="true" />
                  <span>Avaliar no Google</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => {
                    arcadeAudio.playCoinCollect();
                    onApplyCoupon();
                  }}
                  onMouseEnter={() => arcadeAudio.playHoverBlip()}
                  className={`inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 rounded-xl text-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] ${
                    couponApplied ? 'btn-glow-green' : 'btn-glow-outline'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {couponApplied
                      ? 'Cupom PLAYFUL5 Ativo (5% OFF)'
                      : 'Já Avaliei · Ativar Cupom 5% OFF'}
                  </span>
                </button>

                <a
                  href={whatsappProofUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => arcadeAudio.playHoverBlip()}
                  onClick={() => arcadeAudio.playMenuPop()}
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 rounded-xl btn-glow-green text-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Enviar Print no WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
