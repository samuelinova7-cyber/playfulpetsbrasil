import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/storeData';
import { arcadeAudio } from '../utils/arcadeAudio';

export function WhatsAppFloatingButton() {
  const whatsappUrl = buildWhatsAppUrl(
    'Olá, PlayFul Pets Brasil! Vim pelo site e gostaria de falar com a equipe.'
  );

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => arcadeAudio.playHoverBlip()}
      onClick={() => arcadeAudio.playLevelUp()}
      aria-label="Chamar no WhatsApp da PlayFul Pets Brasil"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 min-h-[50px] px-5 py-3 rounded-full btn-glow-green border border-white/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
    >
      <MessageCircle className="w-5 h-5 shrink-0 fill-white/15" aria-hidden="true" />
      <span className="text-sm sm:text-base font-bold whitespace-nowrap">WhatsApp</span>
    </a>
  );
}
