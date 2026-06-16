import { ThemeProvider } from '@/components/ThemeProvider';
import { CartProvider } from '@/components/CartProvider';
import { CartSidebar } from '@/components/CartSidebar';
import { Header } from '@/sections/Header';
import { HeroSection } from '@/sections/HeroSection';
import { YCBannerSection } from '@/sections/YCBannerSection';
import { ProductsSection } from '@/sections/ProductsSection';
import { FlavorsSection } from '@/sections/FlavorsSection';
import { BenefitsSection } from '@/sections/BenefitsSection';
import { SustainabilitySection } from '@/sections/SustainabilitySection';
import { TestimonialsSection } from '@/sections/TestimonialsSection';
import { ContactSection } from '@/sections/ContactSection';
import { Footer } from '@/sections/Footer';

function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <div className="min-h-screen bg-white dark:bg-black transition-colors duration-300">
          <Header />
          <main>
            <HeroSection />
            <YCBannerSection />
            <ProductsSection />
            <FlavorsSection />
            <BenefitsSection />
            <SustainabilitySection />
            <TestimonialsSection />
            <ContactSection />
          </main>
          <Footer />
          <CartSidebar />
        </div>
      </CartProvider>
    </ThemeProvider>
  );
}

export default App;
