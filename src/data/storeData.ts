export type ProductCategory =
  | 'Todos'
  | 'Rações & Petiscos'
  | 'Saúde & Proteção'
  | 'Brinquedos & Mimos';

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<ProductCategory, 'Todos'>;
  tag?: string;
  originalPrice?: number;
  price?: number;
  installmentNote?: string;
  image: string;
  imageAlt: string;
}

export interface PetService {
  id: string;
  number: string;
  title: string;
  summary: string;
  highlights: string[];
}

export interface GroomingPackage {
  id: string;
  name: string;
  sizeLabel: string;
  price: number;
  tag: string;
  includes: string[];
  bodyClipInfo: string;
}

export interface PackagePolicyBlock {
  id: string;
  title: string;
  items: string[];
}

export interface StoryChapter {
  id: string;
  number: string;
  title: string;
  text: string;
}

export interface Differentiator {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface BrandValue {
  title: string;
  description: string;
}

export interface GoogleReview {
  id: string;
  author: string;
  petInfo: string;
  rating: number;
  text: string;
  dateLabel: string;
}

export interface InstagramReel {
  id: string;
  title: string;
  topic: string;
  duration: string;
  videoUrl: string;
  posterImage: string;
  imageAlt: string;
  url: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SocialNotification {
  id: string;
  type: 'purchase' | 'review' | 'whatsapp';
  message: string;
  timeLabel: string;
}

export const MEDIA_ASSETS = {
  logoUrl:
    'https://res.cloudinary.com/ojr5viii/image/upload/v1795826002/WhatsApp_Image_2026-11-27_at_8.14.01_PM.jpg',
  heroVideoUrl:
    'https://res.cloudinary.com/ojr5viii/video/upload/v1795825641/Pets_interacting_and_logo_shining_38a4c88d.mp4',
  productsVideoUrl:
    'https://res.cloudinary.com/ojr5viii/video/upload/v1795825641/Pets_moving_and_interacting_6b14b3ff.mp4',
  storyVideoUrl:
    'https://res.cloudinary.com/ojr5viii/video/upload/v1795825640/Pets_moving_and_logo_shining_9e6c0173.mp4',
  groomingVideoUrl:
    'https://res.cloudinary.com/ojr5viii/video/upload/v1795825641/Pet_movements_interacting_profes__c6736dfa.mp4',
  plansVideoUrl:
    'https://res.cloudinary.com/oxqe07mg/video/upload/v1795896786/WhatsApp_Video_2026-11-28_at_4.24.46_PM.mp4',
  couponVideoUrl:
    'https://res.cloudinary.com/oxqe07mg/video/upload/v1796053662/Anime_image_resizing_and_animation_011c626d.mp4',
  instagramBannerImageUrl:
    'https://res.cloudinary.com/ojr5viii/image/upload/v1795825390/WhatsApp_Image_2026-11-27_at_7.52.38_PM.jpg',
  locationImageUrl:
    'https://res.cloudinary.com/ojr5viii/image/upload/v1795826002/WhatsApp_Image_2026-11-27_at_7.52.39_PM.jpg',
};

export const STORE_GALLERY_PHOTOS: string[] = [
  'https://res.cloudinary.com/oxqe07mg/image/upload/v1795898296/WhatsApp_Image_2026-11-28_at_5.34.01_PM.jpg',
  'https://res.cloudinary.com/oxqe07mg/image/upload/v1795898286/WhatsApp_Image_2026-11-28_at_5.34.14_PM_2.jpg',
  'https://res.cloudinary.com/oxqe07mg/image/upload/v1795898287/WhatsApp_Image_2026-11-28_at_5.34.08_PM.jpg',
  'https://res.cloudinary.com/oxqe07mg/image/upload/v1795898287/WhatsApp_Image_2026-11-28_at_5.34.10_PM.jpg',
  'https://res.cloudinary.com/oxqe07mg/image/upload/v1795898287/WhatsApp_Image_2026-11-28_at_5.34.09_PM_1.jpg',
  'https://res.cloudinary.com/oxqe07mg/image/upload/v1795898286/WhatsApp_Image_2026-11-28_at_5.34.13_PM.jpg',
  'https://res.cloudinary.com/oxqe07mg/image/upload/v1795898287/WhatsApp_Image_2026-11-28_at_5.34.10_PM_1.jpg',
  'https://res.cloudinary.com/oxqe07mg/image/upload/v1795898286/WhatsApp_Image_2026-11-28_at_5.34.12_PM.jpg',
  'https://res.cloudinary.com/oxqe07mg/image/upload/v1795898288/WhatsApp_Image_2026-11-28_at_5.34.09_PM.jpg',
  'https://res.cloudinary.com/oxqe07mg/image/upload/v1795898288/WhatsApp_Image_2026-11-28_at_5.34.05_PM.jpg',
  'https://res.cloudinary.com/oxqe07mg/image/upload/v1795898286/WhatsApp_Image_2026-11-28_at_5.34.11_PM.jpg',
  'https://res.cloudinary.com/oxqe07mg/image/upload/v1795898286/WhatsApp_Image_2026-11-28_at_5.34.14_PM_1.jpg',
  'https://res.cloudinary.com/oxqe07mg/image/upload/v1795898286/WhatsApp_Image_2026-11-28_at_5.34.14_PM.jpg',
];

export const BRAND_INFO = {
  name: 'PlayFul Pets Brasil',
  instagramHandle: '@playfulpetsbrasil',
  instagramUrl: 'https://instagram.com/playfulpetsbrasil',
  address: 'Rua Francisco Derosso, 5811 – Curitiba, PR',
  neighborhood: 'Xaxim / Boqueirão, Curitiba – PR',
  whatsappDisplay: '(41) 99712-7832',
  whatsappNumber: '5541997127832',
  googleReviewUrl: 'https://g.page/r/Cb7vDIvmLMa-EAE/review',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Rua+Francisco+Derosso+5811+Curitiba+PR',
  wazeUrl:
    'https://waze.com/ul?q=Rua%20Francisco%20Derosso%205811%20Curitiba%20PR&navigate=yes',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Rua%20Francisco%20Derosso%205811%20Curitiba%20PR&t=&z=16&ie=UTF8&iwloc=&output=embed',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Todos',
  'Rações & Petiscos',
  'Saúde & Proteção',
  'Brinquedos & Mimos',
];

export const PRODUCTS: Product[] = [
  {
    id: 'simparic-trio-3mg-1cp',
    name: 'Antipulgas Simparic Trio 3mg para Cães 1,25 a 2,5kg (1 comprimido)',
    subtitle:
      'Proteção contra pulgas e carrapatos; atua contra vermes intestinais; auxilia na prevenção do verme do coração e verme pulmonar. Comprimido mastigável e palatável com 35 dias de proteção. Produto original.',
    category: 'Saúde & Proteção',
    tag: 'Promoção de Natal · Original',
    originalPrice: 108.99,
    price: 86.9,
    installmentNote: 'em até 2x sem juros no cartão',
    image:
      'https://res.cloudinary.com/oxqe07mg/image/upload/v1797029569/WhatsApp_Image_2026-12-07_at_3.29.37_PM_1.jpg',
    imageAlt:
      'Antipulgas Simparic Trio 3mg para cães de 1,25 a 2,5kg caixa com 1 comprimido mastigável',
  },
  {
    id: 'simparic-trio-3mg-3cp',
    name: 'Antipulgas Simparic Trio 3mg para Cães 1,25 a 2,5kg (3 comprimidos)',
    subtitle:
      'Proteção contra pulgas e carrapatos; atua contra vermes intestinais; auxilia na prevenção do verme do coração e verme pulmonar. Comprimido mastigável e palatável com 35 dias de proteção. Produto original.',
    category: 'Saúde & Proteção',
    tag: 'Promoção de Natal · Original',
    originalPrice: 288.99,
    price: 259.99,
    installmentNote: 'em até 2x sem juros no cartão',
    image:
      'https://res.cloudinary.com/oxqe07mg/image/upload/v1797029570/WhatsApp_Image_2026-12-07_at_3.29.37_PM.jpg',
    imageAlt:
      'Antipulgas Simparic Trio 3mg para cães de 1,25 a 2,5kg caixa com 3 comprimidos mastigáveis',
  },
  {
    id: 'simparic-trio-6mg-1cp',
    name: 'Antipulgas Simparic Trio 6mg para Cães 2,6 a 5kg (1 comprimido)',
    subtitle:
      'Proteção contra pulgas e carrapatos; atua contra vermes intestinais; auxilia na prevenção do verme do coração e verme pulmonar. Comprimido mastigável e palatável com 35 dias de proteção. Produto original.',
    category: 'Saúde & Proteção',
    tag: 'Promoção de Natal · Original',
    originalPrice: 108.99,
    price: 86.99,
    installmentNote: 'em até 2x sem juros no cartão',
    image:
      'https://res.cloudinary.com/oxqe07mg/image/upload/v1797030711/WhatsApp_Image_2026-12-07_at_3.33.34_PM_1.jpg',
    imageAlt:
      'Antipulgas Simparic Trio 6mg para cães de 2,6 a 5kg caixa com 1 comprimido mastigável',
  },
  {
    id: 'simparic-trio-6mg-3cp',
    name: 'Antipulgas Simparic Trio 6mg para Cães 2,6 a 5kg (3 comprimidos)',
    subtitle:
      'Proteção contra pulgas e carrapatos; atua contra vermes intestinais; auxilia na prevenção do verme do coração e verme pulmonar. Comprimido mastigável e palatável com 35 dias de proteção. Produto original.',
    category: 'Saúde & Proteção',
    tag: 'Promoção de Natal · Original',
    originalPrice: 325.9,
    price: 259.9,
    installmentNote: 'em até 2x sem juros no cartão',
    image:
      'https://res.cloudinary.com/oxqe07mg/image/upload/v1797030711/WhatsApp_Image_2026-12-07_at_3.33.34_PM.jpg',
    imageAlt:
      'Antipulgas Simparic Trio 6mg para cães de 2,6 a 5kg caixa com 3 comprimidos mastigáveis',
  },
  {
    id: 'simparic-trio-12mg-1cp',
    name: 'Antipulgas Simparic Trio 12mg para Cães 5,1 a 10kg (1 comprimido)',
    subtitle:
      'Proteção contra pulgas e carrapatos; atua contra vermes intestinais; auxilia na prevenção do verme do coração e verme pulmonar. Comprimido mastigável e palatável com 35 dias de proteção. Produto original.',
    category: 'Saúde & Proteção',
    tag: 'Promoção de Natal · Original',
    originalPrice: 122.9,
    price: 98.9,
    installmentNote: 'em até 2x sem juros no cartão',
    image:
      'https://res.cloudinary.com/oxqe07mg/image/upload/v1797030849/WhatsApp_Image_2026-12-07_at_6.22.50_PM.jpg',
    imageAlt:
      'Antipulgas Simparic Trio 12mg para cães de 5,1 a 10kg caixa com 1 comprimido mastigável',
  },
  {
    id: 'simparic-trio-12mg-3cp',
    name: 'Antipulgas Simparic Trio 12mg para Cães 5,1 a 10kg (3 comprimidos)',
    subtitle:
      'Proteção contra pulgas e carrapatos; atua contra vermes intestinais; auxilia na prevenção do verme do coração e verme pulmonar. Comprimido mastigável e palatável com 35 dias de proteção. Produto original.',
    category: 'Saúde & Proteção',
    tag: 'Promoção de Natal · Original',
    originalPrice: 320.99,
    price: 258.9,
    installmentNote: 'em até 2x sem juros no cartão',
    image:
      'https://res.cloudinary.com/oxqe07mg/image/upload/v1797031930/WhatsApp_Image_2026-12-07_at_6.22.52_PM.jpg',
    imageAlt:
      'Antipulgas Simparic Trio 12mg para cães de 5,1 a 10kg caixa com 3 comprimidos mastigáveis',
  },
  {
    id: 'simparic-trio-24mg-1cp',
    name: 'Antipulgas Simparic Trio 24mg para Cães 10,1 a 20kg (1 comprimido)',
    subtitle:
      'Proteção contra pulgas e carrapatos; atua contra vermes intestinais; auxilia na prevenção do verme do coração e verme pulmonar. Comprimido mastigável e palatável com 35 dias de proteção. Produto original.',
    category: 'Saúde & Proteção',
    tag: 'Promoção de Natal · Original',
    originalPrice: 147.99,
    price: 117.9,
    installmentNote: 'em até 2x sem juros no cartão',
    image:
      'https://res.cloudinary.com/oxqe07mg/image/upload/v1797031139/WhatsApp_Image_2026-12-07_at_6.23.40_PM.jpg',
    imageAlt:
      'Antipulgas Simparic Trio 24mg para cães de 10,1 a 20kg caixa com 1 comprimido mastigável',
  },
  {
    id: 'simparic-trio-24mg-3cp',
    name: 'Antipulgas Simparic Trio 24mg para Cães 10,1 a 20kg (3 comprimidos)',
    subtitle:
      'Proteção contra pulgas e carrapatos; atua contra vermes intestinais; auxilia na prevenção do verme do coração e verme pulmonar. Comprimido mastigável e palatável com 35 dias de proteção. Produto original.',
    category: 'Saúde & Proteção',
    tag: 'Promoção de Natal · Original',
    originalPrice: 443.97,
    price: 349.9,
    installmentNote: 'em até 2x sem juros no cartão',
    image:
      'https://res.cloudinary.com/oxqe07mg/image/upload/v1797030999/WhatsApp_Image_2026-12-07_at_6.23.39_PM.jpg',
    imageAlt:
      'Antipulgas Simparic Trio 24mg para cães de 10,1 a 20kg caixa com 3 comprimidos mastigáveis',
  },
  {
    id: 'simparic-trio-48mg-1cp',
    name: 'Antipulgas Simparic Trio 48mg para Cães 20,1 a 40kg (1 comprimido)',
    subtitle:
      'Proteção contra pulgas e carrapatos; atua contra vermes intestinais; auxilia na prevenção do verme do coração e verme pulmonar. Comprimido mastigável e palatável com 35 dias de proteção. Produto original.',
    category: 'Saúde & Proteção',
    tag: 'Promoção de Natal · Original',
    originalPrice: 167.99,
    price: 133.9,
    installmentNote: 'em até 2x sem juros no cartão',
    image:
      'https://res.cloudinary.com/oxqe07mg/image/upload/v1797032483/WhatsApp_Image_2026-12-07_at_6.24.18_PM_1.jpg',
    imageAlt:
      'Antipulgas Simparic Trio 48mg para cães de 20,1 a 40kg caixa com 1 comprimido mastigável',
  },
  {
    id: 'simparic-trio-48mg-3cp',
    name: 'Antipulgas Simparic Trio 48mg para Cães 20,1 a 40kg (3 comprimidos)',
    subtitle:
      'Proteção contra pulgas e carrapatos; atua contra vermes intestinais; auxilia na prevenção do verme do coração e verme pulmonar. Comprimido mastigável e palatável com 35 dias de proteção. Produto original.',
    category: 'Saúde & Proteção',
    tag: 'Promoção de Natal · Original',
    originalPrice: 503.97,
    price: 399.9,
    installmentNote: 'em até 2x sem juros no cartão',
    image:
      'https://res.cloudinary.com/oxqe07mg/image/upload/v1797031252/WhatsApp_Image_2026-12-07_at_6.24.18_PM.jpg',
    imageAlt:
      'Antipulgas Simparic Trio 48mg para cães de 20,1 a 40kg caixa com 3 comprimidos mastigáveis',
  },
  {
    id: 'simparic-120mg-1cp',
    name: 'Antipulgas Simparic 120mg para Cães 40 a 60kg (1 comprimido)',
    subtitle:
      'Embalagem com 1 comprimido. Elimina 100% de pulgas e carrapatos; comprimido mastigável e altamente palatável; combate também três tipos de sarnas. Indicado para cães a partir de 8 semanas de idade; começa a agir em 3 horas e protege por até 35 dias. Produto original.',
    category: 'Saúde & Proteção',
    tag: 'Promoção de Natal · Original',
    originalPrice: 168.99,
    price: 108.9,
    installmentNote: 'em até 2x sem juros no cartão',
    image:
      'https://res.cloudinary.com/oxqe07mg/image/upload/v1797032768/WhatsApp_Image_2026-12-07_at_6.24.52_PM.jpg',
    imageAlt:
      'Antipulgas Simparic 120mg para cães de 40 a 60kg embalagem com 1 comprimido mastigável',
  },
  {
    id: 'simparic-120mg-3cp',
    name: 'Antipulgas Simparic 120mg para Cães 40 a 60kg (3 comprimidos)',
    subtitle:
      'Embalagem com 3 comprimidos. Elimina 100% de pulgas e carrapatos; comprimido mastigável e altamente palatável; combate também três tipos de sarnas. Indicado para cães a partir de 8 semanas de idade; começa a agir em 3 horas e protege por até 35 dias. Produto original.',
    category: 'Saúde & Proteção',
    tag: 'Promoção de Natal · Original',
    originalPrice: 428.99,
    price: 278.9,
    installmentNote: 'em até 2x sem juros no cartão',
    image:
      'https://res.cloudinary.com/oxqe07mg/image/upload/v1797032768/WhatsApp_Image_2026-12-07_at_6.24.52_PM_1.jpg',
    imageAlt:
      'Antipulgas Simparic 120mg para cães de 40 a 60kg embalagem com 3 comprimidos mastigáveis',
  },
  {
    id: 'biscoito-special-dog-ultralife-500g',
    name: 'Biscoito Special Dog Ultralife para Cães Adultos Original 500 g',
    subtitle:
      'Indicado para cães adultos de todos os portes; auxilia na saúde articular e contribui para o cuidado oral. Sabor Aveia e Mel, sem adição de corante, açúcar ou transgênicos. Validade: 15.01.27.',
    category: 'Rações & Petiscos',
    tag: 'Promoção de Natal · Validade 15.01.27',
    originalPrice: 26.99,
    price: 16.5,
    installmentNote: 'Validade: 15.01.27',
    image:
      'https://res.cloudinary.com/oxqe07mg/image/upload/v1797695557/WhatsApp_Image_2026-12-11_at_8.48.59_AM.jpg',
    imageAlt:
      'Biscoito Special Dog Ultralife Original 500g sabor Aveia e Mel para cães adultos (Validade 15.01.27)',
  },
  {
    id: 'biscoito-special-dog-ultralife-500g-natal',
    name: 'Biscoito Special Dog Ultralife para Cães Adultos Original 500 g',
    subtitle:
      'Indicado para cães adultos de todos os portes; auxilia na saúde articular e contribui para o cuidado oral. Sabor Aveia e Mel, sem adição de corante, açúcar ou transgênicos.',
    category: 'Rações & Petiscos',
    tag: 'Promoção de Natal · Aveia & Mel',
    originalPrice: 25.99,
    price: 16.5,
    installmentNote: 'em até 2x sem juros no cartão',
    image:
      'https://res.cloudinary.com/oxqe07mg/image/upload/v1797033084/WhatsApp_Image_2026-12-11_at_8.49.01_AM.jpg',
    imageAlt:
      'Biscoito Special Dog Ultralife Original 500g sabor Aveia e Mel para cães adultos',
  },
  {
    id: 'revolution-plus-gatos-1pipeta',
    name: 'Antipulgas Revolution Plus para Gatos de 2,6 kg a 5 kg (1 pipeta)',
    subtitle:
      'Indicado para gatos a partir de 8 semanas. Age em 6 horas contra pulgas, secagem rápida em 4 horas e duração de 35 dias por aplicação. Proteção completa 6 em 1: pulgas (ovos e larvas), carrapatos, ácaros de orelha, 2 vermes intestinais e verme do coração.',
    category: 'Saúde & Proteção',
    tag: 'Promoção de Natal · Especial Gatos',
    originalPrice: 114.99,
    price: 85.9,
    installmentNote: 'em até 2x sem juros no cartão',
    image:
      'https://res.cloudinary.com/oxqe07mg/image/upload/v1797033155/WhatsApp_Image_2026-12-11_at_8.49.03_AM.jpg',
    imageAlt:
      'Antipulgas Revolution Plus para gatos de 2,6 a 5kg com 1 pipeta de aplicação tópica',
  },
  {
    id: 'revolution-plus-gatos-3pipetas',
    name: 'Antipulgas Revolution Plus para Gatos de 2,6 kg a 5 kg (3 pipetas)',
    subtitle:
      'Indicado para gatos a partir de 8 semanas. Age em 6 horas contra pulgas, secagem rápida em 4 horas e duração de 35 dias por aplicação. Proteção completa 6 em 1: pulgas (ovos e larvas), carrapatos, ácaros de orelha, 2 vermes intestinais e verme do coração.',
    category: 'Saúde & Proteção',
    tag: 'Promoção de Natal · Especial Gatos',
    originalPrice: 271.99,
    price: 203.5,
    installmentNote: 'em até 2x sem juros no cartão',
    image:
      'https://res.cloudinary.com/oxqe07mg/image/upload/v1797033154/WhatsApp_Image_2026-12-11_at_8.49.03_AM_1.jpg',
    imageAlt:
      'Antipulgas Revolution Plus para gatos de 2,6 a 5kg caixa com 3 pipetas de aplicação tópica',
  },
  {
    id: 'vermitril-cat-1mg',
    name: 'Vermitril Cat 1mg – Antiparasitário para Gatos',
    subtitle:
      'Indicado para gatos a partir de 700 g; auxilia no combate a pulgas, carrapatos, sarnas, vermes intestinais e dirofilariose (verme do coração). Comprimidos mastigáveis sabor carne com ivermectina 1 mg.',
    category: 'Saúde & Proteção',
    tag: 'Promoção de Natal · Especial Gatos',
    originalPrice: 35.0,
    price: 22.0,
    installmentNote: 'em até 2x sem juros no cartão',
    image:
      'https://res.cloudinary.com/oxqe07mg/image/upload/v1797033255/WhatsApp_Image_2026-12-11_at_8.49.04_AM.jpg',
    imageAlt:
      'Vermitril Cat 1mg antiparasitário mastigável sabor carne para gatos',
  },
  {
    id: 'vermitril-max-12mg',
    name: 'Vermitril Max 12mg – Antiparasitário para Cães',
    subtitle:
      'Indicado para cães conforme o peso do animal. Ação antiparasitária 4 em 1 contra pulgas, carrapatos, sarnas e vermes internos. Comprimidos mastigáveis com sabor agradável para fácil aceitação.',
    category: 'Saúde & Proteção',
    tag: 'Promoção de Natal · Ação 4 em 1',
    originalPrice: 42.0,
    price: 25.0,
    installmentNote: 'em até 2x sem juros no cartão',
    image:
      'https://res.cloudinary.com/oxqe07mg/image/upload/v1797033408/WhatsApp_Image_2026-12-11_at_8.49.05_AM.jpg',
    imageAlt:
      'Vermitril Max 12mg antiparasitário 4 em 1 mastigável para cães',
  },
  {
    id: 'vermitril-plus-15-30kg',
    name: 'Vermitril Plus – Antiparasitário para Cães de 15 kg a 30 kg (4 comprimidos)',
    subtitle:
      'Indicado para cães entre 15 kg e 30 kg. Ação tripla contra carrapatos, pulgas, sarnas e vermes; fórmula com ivermectina 6 mg, pamoato de pirantel 144 mg e praziquantel 50 mg. Embalagem com 4 comprimidos.',
    category: 'Saúde & Proteção',
    tag: 'Promoção de Natal · Ação Tripla',
    originalPrice: 30.0,
    price: 20.0,
    installmentNote: 'em até 2x sem juros no cartão',
    image:
      'https://res.cloudinary.com/oxqe07mg/image/upload/v1797033593/WhatsApp_Image_2026-12-11_at_8.49.06_AM_1.jpg',
    imageAlt:
      'Vermitril Plus antiparasitário com 4 comprimidos para cães de 15 kg a 30 kg',
  },
  {
    id: 'antitoxico-ucb-oral-20ml',
    name: 'Antitóxico UCB Oral para Cães e Gatos 20ml',
    subtitle:
      'Indicado para cães e gatos no tratamento e prevenção de intoxicações e afecções hepáticas por doenças infecciosas. Excelente ação hepatoprotetora e lipotrópica que previne e trata hipovitaminoses. Frasco conta-gotas de 20 mL.',
    category: 'Saúde & Proteção',
    tag: 'Cães e Gatos · 20 mL',
    price: 25.0,
    image:
      'https://res.cloudinary.com/oxqe07mg/image/upload/v1797033708/WhatsApp_Image_2026-12-11_at_8.49.07_AM.jpg',
    imageAlt:
      'Antitóxico UCB Oral frasco conta-gotas 20ml para cães e gatos',
  },
  {
    id: 'biotril-biofarm-4cp',
    name: 'Biotril Biofarm – Antiparasitário de Amplo Espectro para Cães (4 Comprimidos)',
    subtitle:
      'Indicado para cães na prevenção da dirofilariose (verme do coração) e tratamento/controle de vermes intestinais (ascarídeos, ancilostomídeos, cestódeos e tricurídeos). Fórmula com ivermectina, pamoato de pirantel e praziquantel; uso oral mensal. Embalagem com 4 comprimidos de 512 mg cada.',
    category: 'Saúde & Proteção',
    tag: 'Cães · 4 Comprimidos de 512 mg',
    image:
      'https://res.cloudinary.com/oxqe07mg/image/upload/v1797034311/WhatsApp_Image_2026-12-11_at_8.49.08_AM.jpg',
    imageAlt:
      'Biotril Biofarm antiparasitário de amplo espectro para cães embalagem com 4 comprimidos de 512 mg',
  },
  {
    id: 'therax-plus-1320mg-4cp',
    name: 'Therax Plus 1320mg – Vermífugo de Amplo Espectro para Cães (4 Comprimidos)',
    subtitle:
      'Combate vermes intestinais redondos e chatos (adultos e larvas): ascarídeos, ancilostomídeos, tricurídeos e cestódeos. Praziquantel 100 mg, pamoato de pirantel 288 mg e febantel 300 mg. Dose única via oral, sem jejum prévio; cada comprimido atende até 20 kg. Embalagem com 4 comprimidos.',
    category: 'Saúde & Proteção',
    tag: 'Cães até 20 kg · 4 Comprimidos',
    price: 45.0,
    image:
      'https://res.cloudinary.com/oxqe07mg/image/upload/v1797034385/WhatsApp_Image_2026-12-11_at_8.49.09_AM.jpg',
    imageAlt:
      'Therax Plus 1320mg vermífugo de amplo espectro para cães embalagem com 4 comprimidos',
  },
  {
    id: 'nausetrat-ucbvet-20ml',
    name: 'Nausetrat UCBVET – Antiemético Solução Oral 20ml',
    subtitle:
      'Indicado para cães e gatos no controle de náuseas, vômitos, distúrbios digestivos, gases (meteorismo), espasmos pilóricos, soluços persistentes e intolerância digestiva a medicamentos. Contém cloridrato de metoclopramida 500 mg/100 mL; frasco conta-gotas de 20 mL de uso oral.',
    category: 'Saúde & Proteção',
    tag: 'Cães e Gatos · 20 mL',
    image:
      'https://res.cloudinary.com/oxqe07mg/image/upload/v1797035727/WhatsApp_Image_2026-12-11_at_8.49.11_AM.jpg',
    imageAlt:
      'Nausetrat UCBVET antiemético solução oral frasco conta-gotas 20ml para cães e gatos',
  },
  {
    id: 'soft-care-psk-repair-50g',
    name: 'Soft Care PSK Repair System – Loção Hidratante e Cicatrizante 50g',
    subtitle:
      'Indicado para cães e gatos na recuperação de áreas lesionadas e sensibilizadas, promovendo hidratação, cicatrização e restauração da barreira epidérmica. Com Calêndula, Aloe Vera, Confrei, Pantenol e Benzoato de Denatônio (agente amargante que inibe a lambedura). Uso tópico sobre pele limpa e seca.',
    category: 'Saúde & Proteção',
    tag: 'Cães e Gatos · 50g',
    price: 87.99,
    image:
      'https://res.cloudinary.com/oxqe07mg/image/upload/v1797035874/WhatsApp_Image_2026-12-11_at_8.49.12_AM.jpg',
    imageAlt:
      'Soft Care PSK Repair System loção hidratante e cicatrizante 50g para cães e gatos',
  },
  {
    id: 'predivet-5mg-10cp',
    name: 'Predivet 5 mg Anti-inflamatório Mundo Animal (10 Comprimidos)',
    subtitle:
      'Indicado para cães e gatos de todos os portes. Anti-inflamatório à base de prednisolona (5 mg por comprimido) para tratamento dos sintomas de dermatopatias alérgicas, podendo ser administrado com a ração conforme orientação veterinária. Produto original.',
    category: 'Saúde & Proteção',
    tag: 'Promoção de Natal · Original',
    originalPrice: 25.0,
    price: 21.5,
    installmentNote: 'em até 2x sem juros no cartão',
    image:
      'https://res.cloudinary.com/oxqe07mg/image/upload/v1797035990/WhatsApp_Image_2026-12-11_at_8.49.14_AM.jpg',
    imageAlt:
      'Predivet 5 mg anti-inflamatório para cães e gatos Mundo Animal caixa com 10 comprimidos',
  },
  {
    id: 'meloxiflex-2mg-5cp',
    name: 'Meloxiflex 2,0mg – Anti-inflamatório e Analgésico (5 Comprimidos)',
    subtitle:
      'Indicado para cães e gatos em processos inflamatórios agudos, pós-operatórios, lesões traumáticas e doenças osteomusculares. Ação anti-inflamatória, analgésica e antipirética com meloxicam 2,0 mg por comprimido palatável sulcado. Embalagem com 5 comprimidos.',
    category: 'Saúde & Proteção',
    tag: 'Promoção de Natal · 2,0 mg',
    originalPrice: 29.0,
    price: 22.0,
    installmentNote: 'em até 2x sem juros no cartão',
    image:
      'https://res.cloudinary.com/oxqe07mg/image/upload/v1797036053/WhatsApp_Image_2026-12-11_at_8.49.15_AM.jpg',
    imageAlt:
      'Meloxiflex 2,0mg anti-inflamatório e analgésico para cães e gatos caixa com 5 comprimidos',
  },
  {
    id: 'meloxiflex-05mg-5cp',
    name: 'Meloxiflex 0,5mg – Anti-inflamatório e Analgésico (5 Comprimidos)',
    subtitle:
      'Indicado para cães e gatos em inflamações agudas, pós-operatórios, lesões traumáticas e doenças osteomusculares. Ação anti-inflamatória, analgésica e antipirética com meloxicam 0,5 mg por comprimido palatável sulcado. Embalagem com 5 comprimidos.',
    category: 'Saúde & Proteção',
    tag: 'Promoção de Natal · 0,5 mg',
    originalPrice: 22.0,
    price: 16.0,
    installmentNote: 'em até 2x sem juros no cartão',
    image:
      'https://res.cloudinary.com/oxqe07mg/image/upload/v1797036182/WhatsApp_Image_2026-12-11_at_8.49.16_AM.jpg',
    imageAlt:
      'Meloxiflex 0,5mg anti-inflamatório e analgésico para cães e gatos caixa com 5 comprimidos',
  },
  {
    id: 'kinolox-50mg-10cp',
    name: 'Kinolox 50mg – Antibiótico de Amplo Espectro para Cães e Gatos (10 Comprimidos)',
    subtitle:
      'Antibiótico de amplo espectro à base de enrofloxacino (50 mg por comprimido) para cães e gatos. Auxilia no tratamento de infecções bacterianas intestinais, dermatológicas (pele), respiratórias, geniturinárias (urinárias e reprodutivas) e otites (infecções de ouvido). Administração por via oral; embalagem com 10 comprimidos.',
    category: 'Saúde & Proteção',
    tag: 'Promoção de Natal · 10 Comprimidos',
    originalPrice: 30.5,
    price: 26.0,
    installmentNote: 'em até 2x sem juros no cartão',
    image:
      'https://res.cloudinary.com/kdbmsk8y/image/upload/v1797694386/WhatsApp_Image_2026-12-11_at_8.49.17_AM.jpg',
    imageAlt:
      'Kinolox 50mg antibiótico de amplo espectro para cães e gatos caixa com 10 comprimidos',
  },
  {
    id: 'furanil-pomada-50g',
    name: 'Furanil Pomada Antimicrobiano para Cães e Gatos 50 g',
    subtitle:
      'Indicado para cães, gatos e equinos. Antibiótico de longo espectro à base de clorexidina que combate infecções bacterianas e fúngicas. Indicada para uso na pele e mucosas. Produto original.',
    category: 'Saúde & Proteção',
    tag: 'Promoção de Natal · Original',
    originalPrice: 67.0,
    price: 48.0,
    installmentNote: 'em até 2x sem juros no cartão',
    image:
      'https://res.cloudinary.com/kdbmsk8y/image/upload/v1797694386/WhatsApp_Image_2026-12-11_at_8.49.23_AM.jpg',
    imageAlt:
      'Furanil pomada antimicrobiano para cães e gatos bisnaga de 50 g',
  },
  {
    id: 'unguento-chemitec',
    name: 'Unguento Chemitec – Pomada Cicatrizante e Repelente para Uso Veterinário',
    subtitle:
      'Auxilia na cicatrização de feridas e lesões cutâneas provocadas por castração, descorna, marcação a fogo, pequenas cirurgias e queimaduras. Atua como repelente de moscas ajudando a reduzir miíases (bicheiras) e previne contaminações bacterianas. Fórmula com óxido de zinco 15% e ácido cresílico 2%; uso tópico.',
    category: 'Saúde & Proteção',
    tag: 'Promoção de Natal · Cicatrizante',
    originalPrice: 30.59,
    price: 22.9,
    installmentNote: 'em até 2x sem juros no cartão',
    image:
      'https://res.cloudinary.com/kdbmsk8y/image/upload/v1797694386/WhatsApp_Image_2026-12-11_at_8.49.22_AM.jpg',
    imageAlt:
      'Unguento Chemitec pomada cicatrizante e repelente para uso veterinário',
  },
  {
    id: 'vetfresh-soft-care-10ml',
    name: 'Lubrificante Oftálmico Vetfresh Soft Care 10 ml',
    subtitle:
      'Indicado para cães e gatos. Lubrificante oftálmico estéril que proporciona alívio da irritação, ardor e secura dos olhos, protegendo contra exposição solar, ar seco, calor, poeira, vento e cosméticos. Produto original.',
    category: 'Saúde & Proteção',
    tag: 'Cães e Gatos · 10 mL · Original',
    price: 75.0,
    image:
      'https://res.cloudinary.com/kdbmsk8y/image/upload/v1797694385/WhatsApp_Image_2026-12-11_at_8.49.21_AM.jpg',
    imageAlt:
      'Lubrificante oftálmico Vetfresh Soft Care 10 ml para cães e gatos',
  },
  {
    id: 'falexyl-300mg',
    name: 'Falexyl 300mg – Antibiótico para Cães | Cefalexina',
    subtitle:
      'Antibiótico bactericida de amplo espectro para cães à base de cefalexina monohidratada (300 mg por comprimido palatável). Indicado principalmente para infecções bacterianas de pele e tecidos moles, infecções urinárias e outras causadas por bactérias sensíveis à cefalexina. Administração por via oral.',
    category: 'Saúde & Proteção',
    tag: 'Promoção de Natal · 300 mg',
    originalPrice: 73.9,
    price: 60.75,
    installmentNote: 'em até 2x sem juros no cartão',
    image:
      'https://res.cloudinary.com/kdbmsk8y/image/upload/v1797694385/WhatsApp_Image_2026-12-11_at_8.49.18_AM.jpg',
    imageAlt:
      'Falexyl 300mg antibiótico à base de cefalexina para cães',
  },
  {
    id: 'vetaglos-pomada-50g',
    name: 'Vetaglós Pomada Cicatrizante Vetnil 50 g',
    subtitle:
      'Pomada anti-infecciosa, epitelizante e cicatrizante para cães e gatos. Atua em ferimentos infeccionados, escaras de decúbito e feridas cirúrgicas com amplo espectro antibacteriano. Fórmula com gentamicina, sulfadiazina, sulfanilamida, ureia e vitamina A. Uso tópico 1 a 2 vezes ao dia (bisnaga de 50 g).',
    category: 'Saúde & Proteção',
    tag: 'Promoção de Natal · 50 g',
    originalPrice: 78.9,
    price: 72.9,
    installmentNote: 'em até 2x sem juros no cartão',
    image:
      'https://res.cloudinary.com/kdbmsk8y/image/upload/v1797694385/WhatsApp_Image_2026-12-11_at_8.49.20_AM.jpg',
    imageAlt:
      'Vetaglós pomada cicatrizante Vetnil bisnaga de 50 g para cães e gatos',
  },
  {
    id: 'otovet-biofarm-20ml',
    name: 'Otovet Biofarm – Solução Otológica para Cães e Gatos 20ml',
    subtitle:
      'Indicado para cães e gatos no tratamento de otites bacterianas e fúngicas. Ação antibacteriana, antimicótica, anti-inflamatória e analgésica que alivia a dor e o desconforto auricular. Fórmula com enrofloxacina, clotrimazol, dexametasona e lidocaína; uso tópico com bico gotejador (20 mL).',
    category: 'Saúde & Proteção',
    tag: 'Cães e Gatos · 20 mL',
    price: 48.0,
    image:
      'https://res.cloudinary.com/kdbmsk8y/image/upload/v1797694385/WhatsApp_Image_2026-12-11_at_8.49.18_AM_1.jpg',
    imageAlt:
      'Otovet Biofarm solução otológica para cães e gatos frasco gotejador 20ml',
  },
  {
    id: 'optivet-clean-100ml',
    name: 'Optivet Clean 100 ml Spray para Limpeza Periocular Vetnil',
    subtitle:
      'Indicado para higienização da região periocular de cães e gatos (filhotes, adultos e idosos). Uso tópico com extratos de camomila, calêndula e aloe vera, aplicado com gaze em movimentos suaves. Produto original.',
    category: 'Saúde & Proteção',
    tag: 'Promoção de Natal · Original',
    originalPrice: 83.99,
    price: 49.9,
    installmentNote: 'em até 2x sem juros no cartão',
    image:
      'https://res.cloudinary.com/kdbmsk8y/image/upload/v1797694385/WhatsApp_Image_2026-12-11_at_8.49.19_AM.jpg',
    imageAlt:
      'Optivet Clean 100 ml spray para limpeza periocular Vetnil para cães e gatos',
  },
  {
    id: 'kit-alimentacao-completa-caes',
    name: 'Kit Alimentação Completa (Cães)',
    subtitle:
      'Combinação focada no controle de peso e nutrição diária para cães de pequeno porte. Contém ração seca Premier Nutrição Clínica Obesidade, sachê Premier Obesidade (85g), petisco natural Crisp (carne, batata-doce e cenoura) e Premier Cookie Fit (250g).',
    category: 'Rações & Petiscos',
    tag: 'Controle de Peso',
    originalPrice: 147.79,
    price: 139.99,
    image:
      'https://res.cloudinary.com/oxqe07mg/image/upload/v1795896783/WhatsApp_Image_2026-11-28_at_4.28.51_PM.jpg',
    imageAlt:
      'Kit Alimentação Completa para cães com Premier Nutrição Clínica Obesidade, sachê, petisco Crisp e Premier Cookie Fit',
  },
  {
    id: 'kit-diversao-tambem-e-cuidado',
    name: 'Kit Diversão Também é Cuidado (Brinquedos)',
    subtitle:
      'Conjunto de enriquecimento ambiental e interação para cães. Inclui um bichinho de pelúcia (burrinho), um osso azul de silicone, uma bola azul texturizada com cravos e uma bola interativa vermelha recarregável via cabo USB.',
    category: 'Brinquedos & Mimos',
    tag: 'Enriquecimento',
    originalPrice: 135.0,
    price: 125.0,
    image:
      'https://res.cloudinary.com/oxqe07mg/image/upload/v1795896783/WhatsApp_Image_2026-11-28_at_4.28.51_PM_1.jpg',
    imageAlt:
      'Kit Diversão Também é Cuidado com pelúcia burrinho, osso azul de silicone, bola com cravos e bola interativa USB',
  },
  {
    id: 'kit-sabor-e-cuidado-gatos',
    name: 'Kit Sabor e Cuidado (Gatos)',
    subtitle:
      'Voltado para a saúde urinária e controle de bolas de pelo em felinos. Acompanha ração seca Premier Nutrição Clínica Urinário, sachê Premier Urinário, petiscos Crisp (iscas de salmão), Coots Nuggets Hairball Control e patê cremoso ChuChups (4 unidades de 15g).',
    category: 'Rações & Petiscos',
    tag: 'Especial Gatos',
    originalPrice: 153.2,
    price: 145.99,
    image:
      'https://res.cloudinary.com/oxqe07mg/image/upload/v1795896783/WhatsApp_Image_2026-11-28_at_4.28.51_PM_2.jpg',
    imageAlt:
      'Kit Sabor e Cuidado para gatos com Premier Nutrição Clínica Urinário, sachê, Crisp salmão, Coots Nuggets e ChuChups',
  },
  {
    id: 'kit-momento-do-mimo-caes',
    name: 'Kit Momento do Mimo (Cães)',
    subtitle:
      'Linha completa da Special Dog Ultralife para alimentação e agrados. Contém ração seca Special Dog, biscoitos assados de frutas vermelhas (250g), bifinhos sabor carne (400g), além de um sachê (100g) e um patê (100g).',
    category: 'Rações & Petiscos',
    tag: 'Special Dog Ultralife',
    originalPrice: 100.1,
    price: 94.99,
    image:
      'https://res.cloudinary.com/oxqe07mg/image/upload/v1795896783/WhatsApp_Image_2026-11-28_at_4.28.52_PM.jpg',
    imageAlt:
      'Kit Momento do Mimo para cães com Special Dog Ultralife, biscoitos de frutas vermelhas, bifinhos, sachê e patê',
  },
  {
    id: 'kit-protecao-em-dia',
    name: 'Kit Proteção em Dia (Cães 20,1 a 40 kg)',
    subtitle:
      'Combo preventivo contra parasitas e suplementação. Inclui antipulgas e carrapatos Simparic 80mg (3 comprimidos), vermífugo Therax Plus (4 comprimidos) e suplemento Ômex 3 1.100mg (30 cápsulas).',
    category: 'Saúde & Proteção',
    tag: 'Cães 20,1 a 40 kg',
    originalPrice: 445.0,
    price: 399.0,
    image:
      'https://res.cloudinary.com/oxqe07mg/image/upload/v1795896783/WhatsApp_Image_2026-11-28_at_4.28.52_PM_1.jpg',
    imageAlt:
      'Kit Proteção em Dia para cães de 20,1 a 40 kg com Simparic 80mg, Therax Plus e Ômex 3',
  },
  {
    id: 'kit-primeiros-socorros-alergias',
    name: 'Kit Primeiro Socorros – Alergias e Ferimentos (Cães e Gatos)',
    subtitle:
      'Cuidados tópicos e orais de emergência. Contém pomada antisséptica e cicatrizante Saralogo, suplemento polivitamínico Antitóxico UCB Oral, anti-inflamatório e antialérgico Biodex e seringa pré e probiótica PróPet Plus (14g).',
    category: 'Saúde & Proteção',
    tag: 'Oferta válida até 30/10',
    originalPrice: 108.0,
    price: 101.99,
    image:
      'https://res.cloudinary.com/oxqe07mg/image/upload/v1795896783/WhatsApp_Image_2026-11-28_at_4.28.52_PM_2.jpg',
    imageAlt:
      'Kit Primeiros Socorros Alergias e Ferimentos com Saralogo, Antitóxico UCB Oral, Biodex e PróPet Plus',
  },
  {
    id: 'kit-primeiros-socorros-intoxicacao',
    name: 'Kit Primeiros Socorros – Intoxicação (Cães)',
    subtitle:
      'Suporte gastrointestinal e desintoxicante para cães. Composto por carvão ativado em gel Carvbio Pet (14g), pasta probiótica FloraFarm Pet (14g), antiemético em gotas Nausetrat (20ml) e suplemento Glicopan Pet (30ml).',
    category: 'Saúde & Proteção',
    tag: 'Suporte Gastrointestinal',
    originalPrice: 137.09,
    price: 129.99,
    image:
      'https://res.cloudinary.com/oxqe07mg/image/upload/v1795896783/WhatsApp_Image_2026-11-28_at_4.28.52_PM_3.jpg',
    imageAlt:
      'Kit Primeiros Socorros Intoxicação para cães com Carvbio Pet, FloraFarm Pet, Nausetrat e Glicopan Pet',
  },
];

export const GROOMING_PACKAGES: GroomingPackage[] = [
  {
    id: 'pacote-semanal-pequeno',
    name: 'Pacote Semanal',
    sizeLabel: 'Porte pequeno · 4 semanas',
    price: 210.0,
    tag: 'Mais Completo',
    includes: ['4 banhos completos', '2 tosas higiênicas', '1 hidratação nutritiva'],
    bodyClipInfo:
      'Tosa de corpo adicional: R$ 40,00 no mês em que for tosar no dia do banho (mediante agendamento prévio).',
  },
  {
    id: 'pacote-quinzenal-pequeno',
    name: 'Pacote Quinzenal',
    sizeLabel: 'Porte pequeno · 2 por mês',
    price: 110.0,
    tag: 'Prático & Econômico',
    includes: ['2 banhos completos', '1 tosa higiênica'],
    bodyClipInfo:
      'Tosa de corpo adicional: R$ 45,00 no mês em que for tosar no dia do banho (mediante agendamento prévio).',
  },
];

export const SMALL_DOG_GROOMING = {
  title: 'Banho & Tosa para Porte Pequeno até 10kg',
  subtitle: 'Valores avulsos e cuidados essenciais para garantir conforto, estética e saúde',
  options: [
    {
      id: 'tosa-raspada',
      name: 'Raspada',
      description: 'Banho completo + tosa raspada na máquina com acabamento delicado.',
      price: 95.0,
    },
    {
      id: 'tosa-mista',
      name: 'Mista (até 1 dedo de pelo)',
      description: 'Banho completo + tosa mista preservando até 1 dedo de comprimento da pelagem.',
      price: 100.0,
    },
    {
      id: 'tosa-tesoura',
      name: 'Tesoura',
      description: 'Banho completo + modelagem artesanal feita integralmente na tesoura.',
      price: 125.0,
    },
  ],
  waitFee: 'Taxa de espera: R$ 10,00 a cada 30 min após o tempo combinado.',
  importantNotes: [
    'Para tosa mista ou tesoura, o pelinho não pode estar embolado ou enosado.',
    'Não atendemos animais com infestação de pulgas ou carrapatos.',
  ],
  minimumAges: [
    'Tesoura: bebês a partir de 8 meses.',
    'Mista ou raspada: bebês a partir de 12 meses.',
  ],
  careMessage:
    'Todas essas precauções são pensadas com muito carinho para garantir não só a estética, mas principalmente o bem-estar e a saúde do seu bebê. Para nós, cuidar da saúde é tão importante quanto deixar seu pet lindo e feliz!',
};

export interface SingleBathCoatOption {
  id: string;
  coatLabel: string;
  breeds: string;
  price: number;
}

export interface SingleBathTier {
  id: string;
  sizeLabel: string;
  weightLabel: string;
  options: SingleBathCoatOption[];
}

export const SINGLE_BATH_PRICING = {
  title: 'Valores de Banhos Avulsos',
  includedSummary:
    'Banho com escovação sem desembolo · Perfume · Enfeite · Escovação dental (necessário trazer escova ou adquirir uma na loja) · Limpeza externa de ouvido · Corte de unha',
  largeDogPrompt: 'A partir de 26kg: orçar direto no WhatsApp.',
  tiers: [
    {
      id: 'banho-pequeno-10kg',
      sizeLabel: 'Porte Pequeno',
      weightLabel: 'até 10kg',
      options: [
        {
          id: 'p-curto',
          coatLabel: 'Pelo Curto',
          breeds: 'Pinscher, Caramelo, Pug, Buldogue Francês, Basset, Chihuahua entre outros',
          price: 55.0,
        },
        {
          id: 'p-medio',
          coatLabel: 'Pelo Médio',
          breeds: 'SRD, Lhasa, Spitz, Shih-tzu, York, Fiapo de Manga, Maltês, Poodle entre outros',
          price: 60.0,
        },
        {
          id: 'p-longo',
          coatLabel: 'Pelo Longo',
          breeds: 'SRD, Lhasa, Spitz, Shih-tzu, York entre outros',
          price: 65.0,
        },
      ],
    },
    {
      id: 'banho-medio-11-15kg',
      sizeLabel: 'Porte Médio',
      weightLabel: '11kg até 15kg',
      options: [
        {
          id: 'm1-curto',
          coatLabel: 'Pelo Curto',
          breeds: 'Caramelo, SRD, Buldogue Inglês, Basset, Beagle entre outros',
          price: 65.0,
        },
        {
          id: 'm1-medio',
          coatLabel: 'Pelo Médio',
          breeds: 'SRD, Lhasa, Spitz, Shih-tzu, York, Cocker entre outros',
          price: 70.0,
        },
        {
          id: 'm1-longo',
          coatLabel: 'Pelo Longo',
          breeds: 'SRD, Lhasa, Spitz, Shih-tzu, York entre outros',
          price: 80.0,
        },
      ],
    },
    {
      id: 'banho-medio-16-25kg',
      sizeLabel: 'Porte Médio',
      weightLabel: '16kg até 25kg',
      options: [
        {
          id: 'm2-curto',
          coatLabel: 'Pelo Curto',
          breeds: 'Caramelo, SRD, Buldogue Inglês, Basset entre outros',
          price: 65.0,
        },
        {
          id: 'm2-medio',
          coatLabel: 'Pelo Médio',
          breeds: 'SRD, Lhasa, Spitz, York entre outros',
          price: 70.0,
        },
        {
          id: 'm2-longo',
          coatLabel: 'Pelo Longo',
          breeds: 'SRD, Lhasa, Spitz, Shih-tzu, York entre outros',
          price: 80.0,
        },
      ],
    },
  ] as SingleBathTier[],
};

export interface BathComboExtraItem {
  id: string;
  title: string;
  description?: string;
  uniformLabel?: string;
  uniformPrice?: number;
  sizePrices?: { size: 'P' | 'M' | 'G'; price: number }[];
  evaluationOnly?: string;
}

export const BATH_COMBO_EXTRAS = {
  title: 'Serviços extras no combo com banho',
  subtitle: 'Adicione cuidados de acabamento, hidratação e remoção de subpelo junto ao banho avulso',
  items: [
    {
      id: 'extra-tosa-higienica',
      title: 'Tosa Higiênica',
      description: 'Franja, óculos, sola das patinhas e área íntima',
      uniformLabel: 'Todos os Portes',
      uniformPrice: 10.0,
    },
    {
      id: 'extra-hidratacao',
      title: 'Hidratação',
      description: 'Nutrição e maciez intensa para a pelagem',
      sizePrices: [
        { size: 'P', price: 30.0 },
        { size: 'M', price: 45.0 },
        { size: 'G', price: 60.0 },
      ],
    },
    {
      id: 'extra-subpelo',
      title: 'Remoção de Subpelo',
      description: 'Redução de queda de pelos mortos e maior conforto térmico',
      sizePrices: [
        { size: 'P', price: 30.0 },
        { size: 'M', price: 40.0 },
        { size: 'G', price: 50.0 },
      ],
    },
    {
      id: 'extra-patinha',
      title: 'Personalização de Patinha',
      description: 'Acabamento detalhado e arredondamento das patinhas',
      sizePrices: [
        { size: 'P', price: 10.0 },
        { size: 'M', price: 15.0 },
        { size: 'G', price: 20.0 },
      ],
    },
    {
      id: 'extra-rostinho',
      title: 'Personalização de Rostinho',
      description: 'Acabamento delicado respeitando a expressão natural do pet',
      sizePrices: [
        { size: 'P', price: 10.0 },
        { size: 'M', price: 15.0 },
        { size: 'G', price: 20.0 },
      ],
    },
    {
      id: 'extra-desembolo',
      title: 'Desembolo',
      description: 'Remoção cuidadosa de nós conforme sensibilidade e volume da pelagem',
      evaluationOnly: 'Necessário avaliação presencial',
    },
  ] as BathComboExtraItem[],
};

export interface StandaloneServiceItem {
  id: string;
  title: string;
  description: string;
  uniformLabel?: string;
  uniformPrice?: number;
  tierPrices?: { label: string; price: number }[];
}

export const STANDALONE_NO_BATH_SERVICES = {
  title: 'Serviços Avulsos sem Banho',
  subtitle: 'Atendimento pontual com hora marcada para manutenção, higiene e acabamento estético',
  requirementNote:
    'Para os serviços de personalização sem banho, o animalzinho deve estar limpo e escovado.',
  items: [
    {
      id: 'avulso-corte-unha',
      title: 'Corte de Unha',
      description: 'Corte cuidadoso respeitando o conforto e o limite seguro das patinhas',
      tierPrices: [
        { label: 'Porte P e M', price: 10.0 },
        { label: 'Porte G', price: 15.0 },
      ],
    },
    {
      id: 'avulso-tosa-higienica',
      title: 'Tosa Higiênica',
      description: 'Franja, óculos, sola das patinhas e área íntima',
      uniformLabel: 'Todos os Portes',
      uniformPrice: 25.0,
    },
    {
      id: 'avulso-personalizacao-patinha',
      title: 'Personalização de Patinha',
      description: 'Acabamento e modelagem detalhada das patinhas sem banho',
      tierPrices: [
        { label: 'Porte P', price: 20.0 },
        { label: 'Porte M', price: 25.0 },
        { label: 'Porte G', price: 30.0 },
      ],
    },
    {
      id: 'avulso-personalizacao-rostinho',
      title: 'Personalização de Rostinho',
      description: 'Modelagem facial delicada valorizando o olhar e a expressão do pet',
      tierPrices: [
        { label: 'Porte P', price: 20.0 },
        { label: 'Porte M', price: 25.0 },
        { label: 'Porte G', price: 30.0 },
      ],
    },
  ] as StandaloneServiceItem[],
};

export const PACKAGE_POLICIES: PackagePolicyBlock[] = [
  {
    id: 'horarios-remarcacoes',
    title: 'Horários, remarcações e validade',
    items: [
      'São disponibilizados horários à segunda e terça-feira, com horário fixo para cada pet.',
      'Remarcação para outros dias (fora de segunda e terça-feira) tem cobrança adicional.',
      'Em caso de necessidade de remarcar ou faltar, deve-se avisar com 1 dia útil de antecedência (em horário comercial). O sistema não autoriza remarcações em cima da hora, e o cliente perde o banho ou o desconto do pacote.',
      'Validade de uso de cada pacote: 30 dias.',
    ],
  },
  {
    id: 'meses-atipicos',
    title: 'Meses atípicos, feriados e férias',
    items: [
      'Em meses com 5 semanas ou semanas reduzidas por feriados ou férias, os valores são cobrados proporcionalmente.',
      'Em caso de férias da equipa ou pausa em feriados, o aviso é feito com antecedência e pede-se que os clientes façam o mesmo («assim ninguém perde»).',
    ],
  },
  {
    id: 'pagamento-cancelamento',
    title: 'Pagamento e cancelamento',
    items: [
      'O pagamento do pacote é sempre antecipado ou, no máximo, no 1.º banho (sujeito a adicional em caso de atraso).',
      'Em caso de cancelamento após a contratação e pagamento, os banhos já realizados são cobrados como avulsos (sem o desconto do pacote), uma vez que o desconto exige a compra mínima definida.',
      'Não há troca do dia contratado para o fim de semana após a contratação, pois o desconto aplica-se apenas aos dias indicados.',
    ],
  },
  {
    id: 'servicos-extras',
    title: 'Serviços extras',
    items: [
      'Serviços como desembolo, personalização de rostinho, hidratação pré ou pós-viagem, remoção de subpelo, tosa de corpo e transporte são cobrados à parte (consultar valores).',
    ],
  },
  {
    id: 'saude-alergias',
    title: 'Saúde e alergias',
    items: [
      'São utilizados produtos hipoalergénicos que não provocam alergias, mas que também não tratam alergias pré-existentes.',
      'Em caso de alergias, a responsabilidade é do tutor, devendo consultar um médico veterinário da sua confiança se necessário.',
    ],
  },
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'onde-tudo-comecou',
    number: '01',
    title: 'Onde tudo começou',
    text: 'O mercado pet cresceu muito nos últimos anos, mas percebemos que faltava algo essencial: um olhar verdadeiramente especializado para animais que têm dificuldade de adaptação. A PlayFul Pets Brasil nasceu de uma dor real dentro da nossa própria casa. Na época, tínhamos o Snoop, um cãozinho idoso de 12 anos que precisava de cuidados estéticos, mas que, por ser agitado e ficar reativo ao ser manipulado, acabava sendo rejeitado por diversos estabelecimentos logo após o primeiro atendimento.',
  },
  {
    id: 'proposito-e-metodo',
    number: '02',
    title: 'Nosso propósito e método',
    text: 'Olhando para o Snoop, entendemos que esses animais não são "difíceis" — eles apenas precisam de paciência, respeito ao seu tempo e um ambiente seguro. Foi assim que criamos a PlayFul Pets. Sabemos que a perfeição é uma busca diária e estamos em constante evolução, mas temos uma certeza: o segredo para cuidar de um pet especial é a repetição, o costume e a criação de vínculo. Graças aos nossos clientes fiéis, que confiam e apoiam esse processo, provamos todos os dias que o carinho e a constância transformam o medo em confiança.',
  },
  {
    id: 'alem-da-estetica',
    number: '03',
    title: 'Além da estética: saúde e excelência',
    text: 'Com o tempo, nossa preocupação com o bem-estar durante o banho e tosa se expandiu para a saúde integral de cada animalzinho. Montamos nossa loja física seguindo padrões rigorosos de higiene, organização e armazenamento, garantindo que cada item oferecido tenha procedência e qualidade. Para ir ainda mais longe, investimos pesado em conhecimento, realizando diversos cursos na área de nutrição animal para orientar os tutores da melhor forma possível.',
  },
  {
    id: 'futuro-playful',
    number: '04',
    title: 'O futuro da PlayFul Pets',
    text: 'O mercado continua expandindo, e nós crescemos junto com ele sem nunca perder a nossa essência. Para o futuro, nosso compromisso é evoluir cada vez mais, trazendo produtos e serviços de altíssima qualidade com o melhor custo-benefício, para que mais pets — especialmente aqueles que mais precisam de compreensão — tenham uma vida longa, saudável e feliz.',
  },
];

export const DIFFERENTIATORS: Differentiator[] = [
  {
    id: 'hora-marcada',
    number: '01',
    title: 'Atendimento com Hora Marcada (Sem Estresse e Sem Gaiolas Lotadas)',
    description:
      'Trabalhamos exclusivamente com horários agendados. Isso garante que o seu pet tenha atenção total, calma e carinho, reduzindo drasticamente o tempo de espera e o nível de estresse, especialmente para animais idosos ou reativos.',
  },
  {
    id: 'adaptacao',
    number: '02',
    title: 'Especialistas em Pets com Dificuldade de Adaptação',
    description:
      'Temos experiência prática e paciência para lidar com animais agitados, medrosos ou que já foram rejeitados em outros lugares. Usamos a repetição e o respeito ao tempo do animal para construir confiança.',
  },
  {
    id: 'humanizado',
    number: '03',
    title: 'Atendimento Humanizado para Pets e Tutores',
    description:
      'Aqui, ninguém é apenas um número de ficha. Ouvimos as necessidades da família, explicamos cada etapa do cuidado e tratamos você e seu melhor amigo com empatia, transparência e acolhimento.',
  },
  {
    id: 'nutricao',
    number: '04',
    title: 'Domínio Técnico em Saúde e Nutrição',
    description:
      'Não somos apenas vendedores; somos estudiosos do bem-estar animal. Com experiência e capacitação contínua em nutrição e saúde pet, oferecemos uma consultoria real para ajudar você a fazer as melhores escolhas para a longevidade do seu cão ou gato.',
  },
  {
    id: 'preco-justo',
    number: '05',
    title: 'Qualidade de Ponta com Preço Justo',
    description:
      'Selecionamos rigorosamente produtos de altíssima qualidade, armazenados sob padrões rígidos de higiene e organização, mas com preços competitivos que batem de frente com as grandes redes — unindo o melhor dos dois mundos: economia e atendimento de bairro.',
  },
];

export const STRATEGIC_IDENTITY = {
  proposito: {
    label: 'Propósito · Por que existimos?',
    text: 'Transformar o cuidado estético e nutricional em uma experiência segura e acolhedora, provando que todo animal merece ser compreendido e bem cuidado, independentemente de suas limitações ou temperamento.',
  },
  missao: {
    label: 'Missão · O que fazemos hoje?',
    text: 'Oferecer serviços de estética com hora marcada e produtos de altíssima qualidade com preço justo, priorizando a saúde, a adaptação emocional de cada pet e a tranquilidade de seu tutor.',
  },
  visao: {
    label: 'Visão · Onde queremos chegar?',
    text: 'Ser a principal referência local em atendimento humanizado para pets especiais/reativos e consultoria de saúde e nutrição animal, crescendo sem nunca perder o cuidado artesanal de bairro.',
  },
  valores: [
    {
      title: 'Paciência e Respeito',
      description: 'O tempo do animal vem sempre antes da pressa do relógio.',
    },
    {
      title: 'Constância',
      description: 'Acreditamos na repetição e no vínculo para gerar segurança.',
    },
    {
      title: 'Excelência Técnica',
      description: 'Estudo contínuo em nutrição, saúde e bem-estar animal.',
    },
    {
      title: 'Higiene e Organização',
      description: 'Cuidado rigoroso com o ambiente e o armazenamento dos produtos.',
    },
    {
      title: 'Transparência e Empatia',
      description: 'Acolhimento verdadeiro tanto para o pet quanto para o tutor.',
    },
  ] as BrandValue[],
};

export const PET_SERVICES: PetService[] = [
  {
    id: 'banho-tosa-hora-marcada',
    number: '01',
    title: 'Banho & Tosa com Hora Marcada',
    summary:
      'Atendimento individualizado, sem espera prolongada e sem gaiolas lotadas. Higienização completa, corte de unhas, limpeza de ouvidos e tosa higiênica ou na máquina/tesoura com carinho e respeito ao ritmo do seu pet.',
    highlights: ['Horário exclusivo', 'Sem gaiolas lotadas', 'Secagem calma e acolhedora'],
  },
  {
    id: 'estetica-pets-especiais',
    number: '02',
    title: 'Estética Adaptada para Pets Idosos e Reativos',
    summary:
      'Metodologia inspirada no legado do Snoop: manejos gentis, pausas respeitosas e construção gradual de vínculo pela repetição para cães medrosos, agitados ou com dificuldade de adaptação.',
    highlights: ['Paciência sem pressa', 'Criação de vínculo', 'Ambiente seguro e tranquilo'],
  },
  {
    id: 'banhos-terapeuticos',
    number: '03',
    title: 'Banhos Terapêuticos & Hidratação Dermatológica',
    summary:
      'Tratamentos específicos para peles sensíveis, alergias e recuperação dermatológica com ativos selecionados, água aquecida controlada e acompanhamento atencioso.',
    highlights: ['Produtos dermatológicos', 'Alívio de sensibilidade', 'Cuidado integral da pelagem'],
  },
];

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: 'rev-mariana',
    author: 'Mariana S.',
    petInfo: 'Tutora de Shih-tzu · Curitiba',
    rating: 5,
    text: 'Atendimento impecável! Levei meu Shih-tzu para o banho terapêutico e ele voltou super cheiroso, calmo e bem cuidado. A loja também tem ótimos preços nas rações Premier.',
    dateLabel: 'Avaliação verificada no Google',
  },
  {
    id: 'rev-carlos',
    author: 'Carlos Eduardo R.',
    petInfo: 'Cliente Estética & Farmácia',
    rating: 5,
    text: 'O atendimento com hora marcada faz toda a diferença aqui na Francisco Derosso. Tudo muito limpo, organizado e a equipe ajuda com qualquer dúvida sobre nutrição, medicamentos e antipulgas.',
    dateLabel: 'Avaliação verificada no Google',
  },
  {
    id: 'rev-fernanda',
    author: 'Fernanda L.',
    petInfo: 'Compras recorrentes pelo WhatsApp',
    rating: 5,
    text: 'Compro sempre os kits de proteção e os brinquedos lá. Entrega super rápida pelo WhatsApp e dá para ver a paciência e o carinho que eles têm pelos animais.',
    dateLabel: 'Avaliação verificada no Google',
  },
];

export const INSTAGRAM_REELS: InstagramReel[] = [
  {
    id: 'reel-1',
    title: 'Bastidores do Banho & Tosa sem estresse',
    topic: 'Estética Animal',
    duration: 'Reels',
    videoUrl:
      'https://res.cloudinary.com/oxqe07mg/video/upload/v1795993730/SnapInsta.to_AQO1r7JANV1Q4QgzqCoxOYDFdO_itHaTcTPPEESYd62a7QblmU1KElVfzC_iLazmpsJsd0PTnktkr1rfzwyfjo6eNoCQEoDC_xrzQWU.mp4',
    posterImage: '/src/assets/images/reel_grooming_shihtzu_1795546563668.jpg',
    imageAlt: 'Reel PlayFul Pets Brasil mostrando bastidores da estética animal sem estresse',
    url: 'https://instagram.com/playfulpetsbrasil',
  },
  {
    id: 'reel-2',
    title: 'Cuidado sem pressa, carinho e adaptação',
    topic: 'Rotina PlayFul Pets',
    duration: 'Reels',
    videoUrl:
      'https://res.cloudinary.com/oxqe07mg/video/upload/v1795993720/SnapInsta.to_AQOcfCUyagpqaI0EN5O-LBVwcrwADHQELr840DfjYNFtWj9uAgGAsKg-k2acKqk34SyRqeWCXPw0GnzPdbl2M-wYeaKrr8u9qdiZvlY.mp4',
    posterImage: '/src/assets/images/reel_vet_care_tip_1795546564431.jpg',
    imageAlt: 'Reel PlayFul Pets Brasil mostrando cuidado individualizado e adaptação',
    url: 'https://instagram.com/playfulpetsbrasil',
  },
  {
    id: 'reel-3',
    title: 'Saúde, nutrição e clientes da semana',
    topic: '@playfulpetsbrasil',
    duration: 'Reels',
    videoUrl:
      'https://res.cloudinary.com/oxqe07mg/video/upload/v1795993713/SnapInsta.to_AQPGb0yVI9uG5iVuZ2FcRSNenGRCU3_sjDLRK1wHmo7r6BmfNDKaQ-I4m6Vrho_tfrs0YELPoisD25ZU_O9uwYLbwhn2fEVDjZuXLog.mp4',
    posterImage: '/src/assets/images/service_lava_pet_1795546563695.jpg',
    imageAlt: 'Reel PlayFul Pets Brasil com dicas de saúde, nutrição e pets atendidos',
    url: 'https://instagram.com/playfulpetsbrasil',
  },
  {
    id: 'reel-4',
    title: 'Momentos na loja e cuidados diários',
    topic: 'Dia a Dia',
    duration: 'Reels',
    videoUrl:
      'https://res.cloudinary.com/oxqe07mg/video/upload/v1795993715/WhatsApp_Video_2026-11-29_at_7.39.42_PM.mp4',
    posterImage: '/src/assets/images/hero_playful_pets_1795546561734.jpg',
    imageAlt: 'Vídeo de rotina e atendimentos na PlayFul Pets Brasil em Curitiba',
    url: 'https://instagram.com/playfulpetsbrasil',
  },
  {
    id: 'reel-5',
    title: 'Carinho, paciência e bem-estar animal',
    topic: 'Comunidade Pet',
    duration: 'Reels',
    videoUrl:
      'https://res.cloudinary.com/oxqe07mg/video/upload/v1795993713/SnapInsta.to_AQOr3bXBh-F3iJ3nNoP_fEQ0Ip6q8N_w8lGeOwKC3SApB1iF-Gir1rZvI7yzWmNBqY3q49iTNmBoJk_0rrBh9URtUijFoPDUTHJMPIE.mp4',
    posterImage: '/src/assets/images/reel_grooming_shihtzu_1795546563668.jpg',
    imageAlt: 'Reel PlayFul Pets Brasil mostrando carinho e bem-estar dos pets',
    url: 'https://instagram.com/playfulpetsbrasil',
  },
  {
    id: 'reel-6',
    title: 'Movimento leve e conforto no cuidado diário',
    topic: 'Estética & Bem-Estar',
    duration: 'Reels',
    videoUrl:
      'https://res.cloudinary.com/oxqe07mg/video/upload/v1796053662/Animate_image_with_smooth_movement_7b4ead6d.mp4',
    posterImage: '/src/assets/images/reel_vet_care_tip_1795546564431.jpg',
    imageAlt: 'Vídeo PlayFul Pets Brasil mostrando conforto e carinho na rotina pet',
    url: 'https://instagram.com/playfulpetsbrasil',
  },
  {
    id: 'reel-7',
    title: 'Energia alegre e estilo PlayFul Pets',
    topic: 'Criatividade Pet',
    duration: 'Reels',
    videoUrl:
      'https://res.cloudinary.com/oxqe07mg/video/upload/v1796053662/Convert_image_to_anime_format_5ed825ed.mp4',
    posterImage: '/src/assets/images/service_lava_pet_1795546563695.jpg',
    imageAlt: 'Vídeo criativo PlayFul Pets Brasil no Instagram',
    url: 'https://instagram.com/playfulpetsbrasil',
  },
  {
    id: 'reel-8',
    title: 'Cuidado profissional e atenção aos detalhes',
    topic: 'PlayFul Pets Brasil',
    duration: 'Reels',
    videoUrl:
      'https://res.cloudinary.com/oxqe07mg/video/upload/v1796053662/Animate_image_with_professional___35809278.mp4',
    posterImage: '/src/assets/images/hero_playful_pets_1795546561734.jpg',
    imageAlt: 'Vídeo de atendimento profissional PlayFul Pets Brasil no Instagram',
    url: 'https://instagram.com/playfulpetsbrasil',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-estetica',
    question: 'Como funciona a Estética Animal com hora marcada?',
    answer:
      'Trabalhamos exclusivamente com horários agendados, sem gaiolas lotadas e sem pressa. Cada pet recebe atenção individualizada, água aquecida, produtos hipoalergênicos e manejo gentil para que o banho e a tosa sejam momentos tranquilos.',
  },
  {
    id: 'faq-reativos',
    question: 'Vocês atendem cães idosos, medrosos ou com dificuldade de adaptação?',
    answer:
      'Sim! Essa é a nossa maior especialidade desde a história do Snoop. Respeitamos o tempo do animal, usamos técnicas de adaptação gradual pela repetição e criamos vínculo para transformar o receio em confiança.',
  },
  {
    id: 'faq-delivery',
    question: 'Vocês fazem entrega (delivery) de rações e medicamentos em Curitiba?',
    answer:
      'Sim! Você pode escolher os produtos aqui mesmo pelo site ou pedir pelo WhatsApp (41) 99712-7832, com orientação técnica nutricional da nossa equipe e entrega rápida para a sua região.',
  },
  {
    id: 'faq-marcas',
    question: 'Quais marcas de ração e medicamentos vocês trabalham?',
    answer:
      'Trabalhamos com linhas super premium e clínicas (como Premier e Special Dog), além de farmácia completa com antipulgas (Simparic), suplementos e kits de primeiros socorros armazenados sob rigoroso padrão de higiene.',
  },
  {
    id: 'faq-local',
    question: 'Onde fica o PlayFul Pets Brasil e como agendar um horário?',
    answer:
      'Estamos localizados na Rua Francisco Derosso, 5811 – Curitiba, PR. Entre em contato pelo WhatsApp (41) 99712-7832 para reservar o horário ideal para o seu melhor amigo ou confirmar horários de sábados e feriados.',
  },
];

export const SOCIAL_NOTIFICATIONS: SocialNotification[] = [
  {
    id: 'notif-1',
    type: 'purchase',
    message:
      'Lucas M. (Curitiba) acabou de garantir o Kit Proteção em Dia (Simparic + Therax Plus)!',
    timeLabel: 'Agora mesmo',
  },
  {
    id: 'notif-2',
    type: 'review',
    message:
      "Juliana P. avaliou o PlayFul Pets Brasil com 5 estrelas no Google: 'Cuidado sem pressa e melhor banho da região!'",
    timeLabel: 'Há 2 minutos',
  },
  {
    id: 'notif-3',
    type: 'whatsapp',
    message:
      'Rafael T. chamou no WhatsApp agora para agendar Pacote Semanal de Banho & Tosa.',
    timeLabel: 'Há 4 minutos',
  },
  {
    id: 'notif-4',
    type: 'purchase',
    message:
      'Beatriz A. comprou Combo Alimentação Completa Premier na loja online.',
    timeLabel: 'Há 6 minutos',
  },
];
