import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CouponSection } from './components/CouponSection';
import { ProductShowcase } from './components/ProductShowcase';
import { OurStorySection } from './components/OurStorySection';
import { EsteticaAnimalSection } from './components/EsteticaAnimalSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { ReviewsSection } from './components/ReviewsSection';
import { InstagramReelsSection } from './components/InstagramReelsSection';
import { FaqSection } from './components/FaqSection';
import { VisitStoreSection } from './components/VisitStoreSection';
import { LocationAndFooter } from './components/LocationAndFooter';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { SocialProofToast } from './components/SocialProofToast';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import type { Product } from './data/storeData';
import { arcadeAudio } from './utils/arcadeAudio';

export default function App() {
  const [soundEnabled, setSoundEnabled] = useState<boolean>(arcadeAudio.isEnabled());
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [couponApplied, setCouponApplied] = useState(false);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleToggleSound = () => {
    const nextState = arcadeAudio.toggle();
    setSoundEnabled(nextState);
  };

  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111115]">
      <Header
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        cartCount={totalCartCount}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">
        <HeroSection />
        <InstagramReelsSection />
        <CouponSection
          couponApplied={couponApplied}
          onApplyCoupon={() => setCouponApplied(true)}
        />
        <ProductShowcase onAddToCart={handleAddToCart} />
        <OurStorySection />
        <EsteticaAnimalSection />
        <WhyChooseSection />
        <ReviewsSection />
        <FaqSection />
        <VisitStoreSection />
        <LocationAndFooter />
      </main>

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        couponApplied={couponApplied}
        onToggleCoupon={() => setCouponApplied((prev) => !prev)}
      />

      <SocialProofToast />
      <WhatsAppFloatingButton />
    </div>
  );
}
