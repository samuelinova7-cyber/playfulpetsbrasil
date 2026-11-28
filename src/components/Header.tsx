import { useState } from 'react';
import { Menu, MessageCircle, ShoppingBag, Volume2, VolumeX, X } from 'lucide-react';
import { BRAND_INFO, buildWhatsAppUrl, MEDIA_ASSETS } from '../data/storeData';
import { arcadeAudio } from '../utils/arcadeAudio';

interface HeaderProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: 'Produtos', href: '#produtos' },
  { label: 'Nossa História', href: '#nossa-historia' },
  { label: 'Estética Animal', href: '#estetica-animal' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Visite a Loja', href: '#visite-nossa-loja' },
  { label: 'Localização', href: '#localizacao' },
];

export function Header({
  soundEnabled,
  onToggleSound,
  cartCount,
  onOpenCart,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const whatsappHref = buildWhatsAppUrl(
    'Olá! Vim pelo site da PlayFul Pets Brasil e gostaria de atendimento.'
  );

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0B0B0E]/90 backdrop-blur-md text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Glowing Logo + Single-line Wordmark */}
        <a
          href="#"
          onClick={() => arcadeAudio.playMenuPop()}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] rounded-lg"
        >
          {!logoError && (
            <span className="relative w-10 h-10 rounded-full overflow-hidden border border-[#FACC15]/80 glow-gold-sm shrink-0 bg-black">
              <img
                src={MEDIA_ASSETS.logoUrl}
                alt="Logotipo PlayFul Pets Brasil"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="w-full h-full object-cover"
              />
            </span>
          )}
          <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-white">
            {BRAND_INFO.name}
          </span>
        </a>

        {/* Zone 2: Concise Single-line Quick Links */}
        <nav
          aria-label="Navegação principal"
          className="hidden xl:flex items-center gap-5 text-sm font-medium text-white/85"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onMouseEnter={() => arcadeAudio.playHoverBlip()}
              onClick={() => arcadeAudio.playMenuPop()}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#FACC15] transition-colors border-b-2 border-transparent hover:border-[#FACC15] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Sound Toggle, Cart Counter, Primary WhatsApp CTA */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleSound}
            onMouseEnter={() => arcadeAudio.playHoverBlip()}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? 'Desativar som arcade' : 'Ativar som arcade'}
            title={soundEnabled ? 'Som Arcade: ON' : 'Som Arcade: OFF'}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-2.5 sm:px-3 py-2 rounded-lg btn-glow-outline text-xs whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-[#FACC15]" aria-hidden="true" />
            ) : (
              <VolumeX className="w-4 h-4 text-white/60" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">
              {soundEnabled ? 'Som: ON' : 'Som: OFF'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              arcadeAudio.playMenuPop();
              onOpenCart();
            }}
            onMouseEnter={() => arcadeAudio.playHoverBlip()}
            aria-label={`Abrir carrinho com ${cartCount} ${cartCount === 1 ? 'item' : 'itens'}`}
            className="relative inline-flex items-center justify-center min-h-[40px] min-w-[40px] px-2.5 py-2 rounded-lg btn-glow-outline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span
              className={`ml-1.5 text-xs font-bold tabular-nums ${
                cartCount > 0 ? 'text-[#FACC15]' : 'text-current'
              }`}
            >
              {cartCount}
            </span>
          </button>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => arcadeAudio.playHoverBlip()}
            onClick={() => arcadeAudio.playLevelUp()}
            className="hidden sm:inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg btn-glow-yellow text-xs sm:text-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Chamar no WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => {
              arcadeAudio.playMenuPop();
              setMobileMenuOpen((prev) => !prev);
            }}
            aria-expanded={mobileMenuOpen}
            aria-label="Abrir menu de navegação"
            className="xl:hidden inline-flex items-center justify-center min-h-[40px] min-w-[40px] rounded-lg btn-glow-outline text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-white/10 bg-[#0B0B0E]/95 backdrop-blur-md px-4 py-4 space-y-2">
          <nav aria-label="Menu móvel" className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  arcadeAudio.playMenuPop();
                  setMobileMenuOpen(false);
                }}
                className="px-3 py-2.5 rounded-lg text-sm font-medium text-white/90 hover:bg-white/10 hover:text-[#FACC15] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              arcadeAudio.playLevelUp();
              setMobileMenuOpen(false);
            }}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg btn-glow-yellow text-sm"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Chamar no WhatsApp</span>
          </a>
        </div>
      )}
    </header>
  );
}
