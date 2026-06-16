import { ArrowRight } from 'lucide-react';
import { SectionTitle } from '@/components/SectionTitle';
import { ProductCard } from '@/components/ProductCard';
import { Carousel } from '@/components/Carousel';
import { products } from '@/data';

export function ProductsSection() {
  return (
    <section
      id="products"
      className="py-20 md:py-32 bg-white dark:bg-black"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-12">
        {/* Section Header */}
        <div className="flex items-end justify-between mb-12">
          <SectionTitle
            title="Our Collection"
            align="left"
            className="!mb-0"
          />
          <a
            href="#flavors"
            className="hidden md:inline-flex items-center gap-1.5 text-green-500 font-medium hover:underline transition-all"
          >
            View All
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Product Carousel */}
        <Carousel>
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </Carousel>

        {/* Mobile View All */}
        <div className="md:hidden mt-8 text-center">
          <a
            href="#flavors"
            className="inline-flex items-center gap-1.5 text-green-500 font-medium"
          >
            View All Flavors
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
