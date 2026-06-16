import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Check } from 'lucide-react';
import { useCart } from './CartProvider';
import type { Product } from '@/data';

interface ProductCardProps {
  product: Product;
  index: number;
}

export function ProductCard({ product, index }: ProductCardProps) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.45, 0.05, 0.55, 0.95],
      }}
      className="group min-w-[280px] w-[280px] bg-grey-100 dark:bg-grey-800 rounded-2xl overflow-hidden transition-transform duration-300 hover:-translate-y-1"
    >
      <div className="relative aspect-square overflow-hidden bg-grey-100 dark:bg-grey-800">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          loading="lazy"
        />
      </div>
      <div className="p-5">
        <h3 className="text-xl font-semibold text-black dark:text-white">
          {product.name}
        </h3>
        <p className="mt-1 text-sm text-grey-600 dark:text-white/60">
          {product.description}
        </p>
        <div className="mt-3 flex gap-2">
          <span className="inline-flex items-center px-2.5 py-1 bg-grey-200 dark:bg-white/10 rounded-lg text-xs font-medium text-black dark:text-white">
            {product.sugar} Sugar
          </span>
          <span className="inline-flex items-center px-2.5 py-1 bg-grey-200 dark:bg-white/10 rounded-lg text-xs font-medium text-black dark:text-white">
            {product.protein} Protein
          </span>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xl font-bold text-black dark:text-white">
            ${product.price.toFixed(2)}
          </span>
          <button
            onClick={handleAdd}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-pill text-sm font-semibold transition-all duration-300 cursor-pointer ${
              added
                ? 'bg-green-500 text-white'
                : 'bg-green-500 text-white hover:bg-green-600 hover:scale-[1.02] active:scale-[0.98]'
            }`}
          >
            {added ? (
              <>
                <Check className="w-4 h-4" />
                Added
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4" />
                Add
              </>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
