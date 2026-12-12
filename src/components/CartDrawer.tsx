import { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Ticket,
  Trash2,
  X,
} from 'lucide-react';
import { BRAND_INFO, buildWhatsAppUrl, formatBRL, type Product } from '../data/storeData';
import { arcadeAudio } from '../utils/arcadeAudio';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  couponApplied: boolean;
  onToggleCoupon: () => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  couponApplied,
  onToggleCoupon,
}: CartDrawerProps) {
  const [deliveryMode, setDeliveryMode] = useState<'entrega' | 'retirada'>('entrega');
  const [customerName, setCustomerName] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [orderSentSummary, setOrderSentSummary] = useState<string | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + (item.product.price ?? 0) * item.quantity,
    0
  );
  const discountAmount = couponApplied ? subtotal * 0.05 : 0;
  const finalTotal = Math.max(0, subtotal - discountAmount);

  const buildOrderMessage = () => {
    const lines = [
      'Olá, PlayFul Pets Brasil! Gostaria de finalizar meu pedido pelo site:',
      '',
      ...items.map(
        (item) =>
          `• ${item.quantity}x ${item.product.name} (${formatBRL(
            (item.product.price ?? 0) * item.quantity
          )})`
      ),
      '',
      `Subtotal: ${formatBRL(subtotal)}`,
    ];
    if (couponApplied) {
      lines.push(`Cupom Avaliação 5 Estrelas (PLAYFUL5 - 5% OFF): -${formatBRL(discountAmount)}`);
    }
    lines.push(
      `Total estimado: ${formatBRL(finalTotal)}`,
      `Recebimento: ${
        deliveryMode === 'entrega'
          ? `Entrega em Curitiba${neighborhood ? ` — Bairro: ${neighborhood}` : ''}`
          : 'Retirada na loja (Rua Francisco Derosso, 5811)'
      }`
    );
    if (customerName.trim()) {
      lines.push(`Nome: ${customerName.trim()}`);
    }
    return lines.join('\n');
  };

  const handleCheckoutWhatsApp = () => {
    arcadeAudio.playLevelUp();
    const message = buildOrderMessage();
    const url = buildWhatsAppUrl(message);
    window.open(url, '_blank', 'noopener,noreferrer');
    setOrderSentSummary(
      `Resumo enviado (${items.reduce((acc, i) => acc + i.quantity, 0)} itens · ${formatBRL(
        finalTotal
      )}). Nossa equipe responderá no WhatsApp.`
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Carrinho de compras"
    >
      {/* Backdrop */}
      <div
        onClick={() => {
          arcadeAudio.playMenuPop();
          onClose();
        }}
        className="fixed inset-0 bg-black/65 backdrop-blur-xs transition-opacity"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 w-full max-w-md bg-white/95 backdrop-blur-xl h-full flex flex-col shadow-2xl border-l border-slate-200">
        {/* Drawer Header */}
        <div className="px-6 py-4 bg-[#0B0B0E] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#FACC15]" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold">Seu Carrinho</h2>
          </div>
          <button
            type="button"
            onClick={() => {
              arcadeAudio.playMenuPop();
              onClose();
            }}
            aria-label="Fechar carrinho"
            className="w-9 h-9 rounded-lg btn-glow-outline flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {orderSentSummary && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-bold">Pedido pronto no WhatsApp</p>
                <p className="mt-0.5 text-xs text-emerald-900">{orderSentSummary}</p>
              </div>
            </div>
          )}

          {items.length === 0 ? (
            <div className="py-16 text-center">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#F4F4F6] text-[#0B0B0E] flex items-center justify-center mb-4">
                <ShoppingBag className="w-6 h-6" aria-hidden="true" />
              </div>
              <p className="font-display text-lg font-bold text-[#0B0B0E]">
                Seu carrinho está vazio
              </p>
              <p className="mt-1.5 text-sm text-[#4A4E5A] max-w-xs mx-auto">
                Adicione rações, kits de proteção ou brinquedos da vitrine para montar seu pedido
                rápido.
              </p>
            </div>
          ) : (
            <>
              <ul className="divide-y divide-slate-200">
                {items.map(({ product, quantity }) => (
                  <li key={product.id} className="py-4 first:pt-0 flex gap-4">
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      referrerPolicy="no-referrer"
                      className="w-20 h-16 rounded-lg object-cover bg-[#F4F4F6] border border-slate-200 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-display text-sm font-bold text-[#111115] leading-snug">
                        {product.name}
                      </p>
                      <p className="mt-1 text-sm font-bold text-[#0B0B0E] tabular-nums">
                        {formatBRL((product.price ?? 0) * quantity)}
                      </p>

                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center border border-slate-200 rounded-lg bg-[#F7F7F8]">
                          <button
                            type="button"
                            onClick={() => {
                              arcadeAudio.playMenuPop();
                              onUpdateQuantity(product.id, -1);
                            }}
                            aria-label={`Diminuir quantidade de ${product.name}`}
                            className="w-8 h-8 flex items-center justify-center text-[#0B0B0E] hover:bg-slate-200/70 rounded-l-lg cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-bold tabular-nums text-[#111115]">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              arcadeAudio.playCoinCollect();
                              onUpdateQuantity(product.id, 1);
                            }}
                            aria-label={`Aumentar quantidade de ${product.name}`}
                            className="w-8 h-8 flex items-center justify-center text-[#0B0B0E] hover:bg-slate-200/70 rounded-r-lg cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            arcadeAudio.playMenuPop();
                            onRemoveItem(product.id);
                          }}
                          aria-label={`Remover ${product.name}`}
                          className="p-1.5 text-[#6B7080] hover:text-red-600 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Delivery / Pickup Quick Checkout Options */}
              <div className="pt-4 border-t border-slate-200 space-y-3">
                <p className="text-xs font-bold text-[#0B0B0E]">Como prefere receber?</p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      arcadeAudio.playMenuPop();
                      setDeliveryMode('entrega');
                    }}
                    className={`min-h-[40px] px-3 py-2 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                      deliveryMode === 'entrega'
                        ? 'btn-glow-dark'
                        : 'bg-white text-[#3F4350] border-slate-200 hover:border-[#0B0B0E]'
                    }`}
                  >
                    Entrega em Curitiba
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      arcadeAudio.playMenuPop();
                      setDeliveryMode('retirada');
                    }}
                    className={`min-h-[40px] px-3 py-2 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                      deliveryMode === 'retirada'
                        ? 'btn-glow-dark'
                        : 'bg-white text-[#3F4350] border-slate-200 hover:border-[#0B0B0E]'
                    }`}
                  >
                    Retirar na Loja
                  </button>
                </div>

                <div className="space-y-2 pt-1">
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Seu nome (opcional)"
                    aria-label="Seu nome"
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-[#111115] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B0B0E]"
                  />
                  {deliveryMode === 'entrega' && (
                    <input
                      type="text"
                      value={neighborhood}
                      onChange={(e) => setNeighborhood(e.target.value)}
                      placeholder="Bairro em Curitiba (opcional)"
                      aria-label="Bairro para entrega"
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-[#111115] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B0B0E]"
                    />
                  )}
                </div>

                {/* Review Coupon Block */}
                <div className="rounded-xl border border-[#FACC15]/70 bg-[#FACC15]/15 p-3.5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B0B0E]">
                      <Ticket className="w-4 h-4 text-[#B45309]" aria-hidden="true" />
                      <span>Cupom Avaliação 5 Estrelas (5% OFF)</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        arcadeAudio.playCoinCollect();
                        onToggleCoupon();
                      }}
                      className={`px-2.5 py-1 rounded-md text-xs font-bold cursor-pointer transition-colors ${
                        couponApplied
                          ? 'bg-emerald-600 text-white'
                          : 'bg-[#0B0B0E] text-[#FACC15] hover:bg-black/85'
                      }`}
                    >
                      {couponApplied ? 'PLAYFUL5 Ativo' : 'Ativar Cupom'}
                    </button>
                  </div>
                  <p className="text-[11px] text-[#3F4350] leading-snug">
                    Avalie com 5 estrelas, comentário detalhado e foto do serviço no Google para
                    validar seu desconto.{' '}
                    <a
                      href={BRAND_INFO.googleReviewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 font-bold text-[#0B0B0E] underline"
                    >
                      <span>Avaliar agora</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </p>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && (
          <div className="border-t border-slate-200 bg-[#F7F7F8] px-6 py-5 space-y-3">
            {couponApplied && (
              <div className="flex items-center justify-between text-xs font-semibold text-emerald-700">
                <span>Desconto Cupom PLAYFUL5 (5%)</span>
                <span className="tabular-nums">-{formatBRL(discountAmount)}</span>
              </div>
            )}
            <div className="flex items-center justify-between text-base">
              <span className="font-medium text-[#4A4E5A]">Total</span>
              <span className="font-display text-2xl font-extrabold text-[#0B0B0E] tabular-nums">
                {formatBRL(finalTotal)}
              </span>
            </div>

            <button
              type="button"
              onClick={handleCheckoutWhatsApp}
              onMouseEnter={() => arcadeAudio.playHoverBlip()}
              className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 rounded-xl btn-glow-yellow text-sm sm:text-base cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B0B0E]"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Finalizar Pedido no WhatsApp</span>
            </button>

            <button
              type="button"
              onClick={() => {
                arcadeAudio.playMenuPop();
                onClearCart();
                setOrderSentSummary(null);
              }}
              className="w-full text-center text-xs font-medium text-[#6B7080] hover:text-[#0B0B0E] py-1 cursor-pointer"
            >
              Limpar carrinho
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
