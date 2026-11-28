import { useEffect, useState } from 'react';
import { MessageCircle, ShoppingBag, Star, X } from 'lucide-react';
import { SOCIAL_NOTIFICATIONS, type SocialNotification } from '../data/storeData';
import { arcadeAudio } from '../utils/arcadeAudio';

export function SocialProofToast() {
  const [visible, setVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dismissedPermanently, setDismissedPermanently] = useState(false);

  useEffect(() => {
    if (dismissedPermanently) return;

    let hideTimeout: number | undefined;
    let cycleTimeout: number | undefined;

    const triggerToast = (nextIdx: number) => {
      setCurrentIndex(nextIdx);
      setVisible(true);
      arcadeAudio.playToastChime();

      hideTimeout = window.setTimeout(() => {
        setVisible(false);
      }, 6500);

      // Next popup in 12s to 18s
      const nextDelayMs = 12000 + Math.floor(Math.random() * 6000);
      cycleTimeout = window.setTimeout(() => {
        const randomNext =
          (nextIdx + 1 + Math.floor(Math.random() * 2)) % SOCIAL_NOTIFICATIONS.length;
        triggerToast(randomNext);
      }, nextDelayMs);
    };

    const initialTimeout = window.setTimeout(() => {
      triggerToast(0);
    }, 12000);

    return () => {
      window.clearTimeout(initialTimeout);
      if (hideTimeout) window.clearTimeout(hideTimeout);
      if (cycleTimeout) window.clearTimeout(cycleTimeout);
    };
  }, [dismissedPermanently]);

  if (!visible || dismissedPermanently) return null;

  const notification: SocialNotification = SOCIAL_NOTIFICATIONS[currentIndex];

  const renderIcon = () => {
    switch (notification.type) {
      case 'purchase':
        return <ShoppingBag className="w-4 h-4 text-[#0B0B0E]" aria-hidden="true" />;
      case 'review':
        return <Star className="w-4 h-4 fill-[#0B0B0E] text-[#0B0B0E]" aria-hidden="true" />;
      case 'whatsapp':
        return <MessageCircle className="w-4 h-4 text-[#0B0B0E]" aria-hidden="true" />;
    }
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 z-30 max-w-xs sm:max-w-sm glass-light rounded-xl border border-[#0B0B0E]/20 shadow-lg p-3.5 pr-9 transition-all duration-200"
    >
      <button
        type="button"
        onClick={() => {
          arcadeAudio.playMenuPop();
          setVisible(false);
          setDismissedPermanently(true);
        }}
        aria-label="Fechar notificação"
        className="absolute top-2.5 right-2.5 w-6 h-6 rounded-md text-[#6B7080] hover:text-[#0B0B0E] hover:bg-black/5 flex items-center justify-center cursor-pointer"
      >
        <X className="w-3.5 h-3.5" />
      </button>

      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-lg bg-[#FACC15] glow-gold-sm flex items-center justify-center shrink-0 mt-0.5">
          {renderIcon()}
        </div>
        <div className="min-w-0">
          <p className="text-xs font-bold text-[#0B0B0E]">{notification.timeLabel}</p>
          <p className="mt-0.5 text-xs sm:text-sm text-[#111115] leading-snug">
            {notification.message}
          </p>
        </div>
      </div>
    </div>
  );
}
