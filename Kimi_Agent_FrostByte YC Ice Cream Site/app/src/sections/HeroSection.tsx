import { motion } from 'framer-motion';
import { Leaf, Zap, CheckCircle, ArrowRight, Star } from 'lucide-react';

const stats = [
  { icon: Leaf, label: '< 5g Sugar' },
  { icon: Zap, label: '20g Protein' },
  { icon: CheckCircle, label: '100% Natural' },
  { icon: ArrowRight, label: 'Fast Delivery' },
];

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen pt-32 pb-20 px-5 md:px-12 bg-white dark:bg-black overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="grid lg:grid-cols-[55%_45%] gap-12 items-center">
          {/* Left Content */}
          <div className="order-2 lg:order-1">
            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5, ease: [0.45, 0.05, 0.55, 0.95] }}
              className="flex flex-wrap items-center gap-3 mb-6"
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-grey-100 dark:bg-white/10 rounded-lg text-xs font-medium text-black dark:text-white">
                <span className="w-1.5 h-1.5 bg-yc-orange rounded-full" />
                YC Backed
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-grey-100 dark:bg-white/10 rounded-lg text-xs font-medium text-black dark:text-white">
                100,000+ Happy Customers
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-grey-100 dark:bg-white/10 rounded-lg text-xs font-medium text-black dark:text-white">
                <Star className="w-3 h-3 fill-green-500 text-green-500" />
                4.9/5
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6, ease: [0.45, 0.05, 0.55, 0.95] }}
              className="text-[48px] lg:text-[80px] xl:text-[96px] font-bold leading-[1.05] tracking-tight text-black dark:text-white"
            >
              Healthy Ice Cream That Actually Tastes Amazing
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7, ease: [0.45, 0.05, 0.55, 0.95] }}
              className="mt-6 text-lg md:text-xl text-grey-600 dark:text-white/70 max-w-[500px] leading-relaxed"
            >
              Low sugar, high protein, personalized flavors. FrostByte is the
              modern ice cream for health-conscious dessert lovers.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8, ease: [0.45, 0.05, 0.55, 0.95] }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <a
                href="#products"
                className="inline-flex items-center px-6 py-3.5 bg-green-500 text-white font-semibold rounded-pill hover:bg-green-600 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                Order Now
              </a>
              <a
                href="#flavors"
                className="inline-flex items-center px-6 py-3.5 border border-black dark:border-white text-black dark:text-white font-semibold rounded-pill hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all"
              >
                Explore Flavors
              </a>
            </motion.div>

            {/* Stats Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.9, ease: [0.45, 0.05, 0.55, 0.95] }}
              className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6"
            >
              {stats.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2.5">
                  <Icon className="w-5 h-5 text-green-500" />
                  <span className="text-sm text-grey-600 dark:text-white/70 font-medium">
                    {label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right - Product Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="order-1 lg:order-2 flex items-center justify-center"
          >
            <img
              src="/assets/hero-product.png"
              alt="FrostByte ice cream collection - Vanilla, Chocolate, and Strawberry"
              className="w-full max-w-[500px] lg:max-w-none drop-shadow-2xl"
              style={{ filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.15))' }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
