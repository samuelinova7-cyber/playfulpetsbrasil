import { useState } from 'react';
import { Check, MessageCircle, Package, ShoppingCart } from 'lucide-react';
import {
  buildWhatsAppUrl,
  formatBRL,
  MEDIA_ASSETS,
  PRODUCT_CATEGORIES,
  PRODUCTS,
  type Product,
  type ProductCategory,
} from '../data/storeData';
import { arcadeAudio } from '../utils/arcadeAudio';
import { FloatingParticles } from './FloatingParticles';

interface ProductShowcaseProps {
  onAddToCart: (product: Product) => void;
}

export function ProductShowcase({ onAddToCart }: ProductShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('Todos');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [bannerVideoError, setBannerVideoError] = useState(false);

  const filteredProducts =
    selectedCategory === 'Todos'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  const handleCategoryChange = (category: ProductCategory) => {
    arcadeAudio.playMenuPop();
    setSelectedCategory(category);
  };

  const handleBuyClick = (product: Product) => {
    arcadeAudio.playCoinCollect();
    onAddToCart(product);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  };

  return (
    <section
      id="produtos"
      className="relative overflow-hidden py-16 sm:py-20 bg-gradient-to-b from-white via-[#F7F7FA] to-white border-b border-slate-200"
    >
      <FloatingParticles color="black" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -left-24 w-96 h-96 rounded-full bg-[#FACC15]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-20 -right-24 w-96 h-96 rounded-full bg-[#FACC15]/15 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Video Showcase Banner above Products */}
        <div className="mb-12 rounded-2xl overflow-hidden bg-[#0B0B0E] border border-[#FACC15]/35 glow-gold">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 relative min-h-[240px] sm:min-h-[300px] bg-black">
              {!bannerVideoError ? (
                <video
                  src={MEDIA_ASSETS.productsVideoUrl}
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-label="Vídeo de pets interagindo e produtos selecionados PlayFul Pets Brasil"
                  onError={() => setBannerVideoError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <img
                  src="/src/assets/images/product_nutrition_combo_1795546562784.jpg"
                  alt="Seleção de produtos de nutrição e cuidado PlayFul Pets Brasil"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              )}
            </div>
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-center text-white glass-dark border-0">
              <p className="text-xs font-semibold text-[#FACC15] tracking-wide">
                Curadoria em Nutrição &amp; Saúde Pet
              </p>
              <h2
                className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Qualidade de ponta com preço justo, armazenada sob rigoroso padrão de higiene.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-white/80 leading-relaxed">
                Cada ração, antipulgas e suplemento da nossa loja é escolhido com base em estudo
                técnico contínuo para promover longevidade ao seu cão ou gato.
              </p>
            </div>
          </div>
        </div>

        {/* Section Header & Segmented Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-8 border-b border-slate-200">
          <div>
            <p className="text-xs sm:text-sm font-semibold text-[#B45309] tracking-wide">
              Ofertas da Semana · Destaques do Pet Shop
            </p>
            <h2
              className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B0B0E] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Vitrine de Produtos em Destaque
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#4A4E5A] max-w-2xl">
              Kits completos com desconto especial direto da nossa loja na Rua Francisco Derosso
              para entrega rápida em Curitiba ou retirada no balcão.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar produtos por categoria"
            className="flex flex-wrap items-center gap-1.5 p-1.5 glass-light rounded-xl self-start lg:self-auto"
          >
            {PRODUCT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  onMouseEnter={() => arcadeAudio.playHoverBlip()}
                  className={`min-h-[38px] px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B0B0E] ${
                    active
                      ? 'btn-glow-dark'
                      : 'text-[#3F4350] hover:text-[#0B0B0E] hover:bg-white/80'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid with Frosted Glass Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProducts.map((product) => {
            const isAdded = recentlyAddedId === product.id;
            const imgFailed = failedImages[product.id];

            return (
              <article
                key={product.id}
                className="group flex flex-col justify-between glass-light rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div>
                  <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-white border border-black/5 flex items-center justify-center">
                    {!imgFailed ? (
                      <img
                        src={product.image}
                        alt={product.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [product.id]: true }))
                        }
                        className="w-full h-full object-contain p-1.5 transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F4F4F6] to-[#EAEAEF]">
                        <Package className="w-10 h-10 text-[#0B0B0E] mb-2" aria-hidden="true" />
                        <span className="text-xs font-semibold text-[#0B0B0E]">
                          {product.category}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Unboxed 1-line metadata */}
                  <div className="mt-4 flex items-center gap-2 text-xs font-medium text-[#555966]">
                    <span>{product.category}</span>
                    {product.tag && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-[#0B0B0E]">{product.tag}</span>
                      </>
                    )}
                  </div>

                  <h3 className="mt-1.5 font-display text-lg font-bold text-[#111115] leading-snug">
                    {product.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#4A4E5A] leading-relaxed">
                    {product.subtitle}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-black/10 flex items-center justify-between gap-4">
                  <div className="tabular-nums">
                    {product.price !== undefined ? (
                      <>
                        {product.originalPrice ? (
                          <p className="text-xs text-[#6B7080] line-through">
                            De {formatBRL(product.originalPrice)}
                          </p>
                        ) : (
                          <p className="text-xs text-[#6B7080]">Preço especial</p>
                        )}
                        <p className="font-display text-xl font-extrabold text-[#0B0B0E]">
                          {formatBRL(product.price)}
                        </p>
                        {product.installmentNote && (
                          <p className="text-[11px] font-semibold text-[#B45309] mt-0.5">
                            {product.installmentNote}
                          </p>
                        )}
                      </>
                    ) : (
                      <>
                        <p className="text-xs text-[#6B7080]">Atendimento direto</p>
                        <p className="font-display text-base font-extrabold text-[#0B0B0E]">
                          Sob consulta
                        </p>
                      </>
                    )}
                  </div>

                  {product.price !== undefined ? (
                    <button
                      type="button"
                      onClick={() => handleBuyClick(product)}
                      onMouseEnter={() => arcadeAudio.playHoverBlip()}
                      className={`inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-xl text-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B0B0E] ${
                        isAdded ? 'btn-glow-dark' : 'btn-glow-yellow'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4" aria-hidden="true" />
                          <span>Adicionado</span>
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="w-4 h-4" aria-hidden="true" />
                          <span>Comprar</span>
                        </>
                      )}
                    </button>
                  ) : (
                    <a
                      href={buildWhatsAppUrl(
                        `Olá, PlayFul Pets Brasil! Gostaria de consultar o valor e a disponibilidade do produto: ${product.name}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => arcadeAudio.playHoverBlip()}
                      onClick={() => arcadeAudio.playMenuPop()}
                      className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-xl btn-glow-green text-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B0B0E]"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Consultar</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
