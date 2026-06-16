import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { Flavor } from '@/data';

interface FlavorCardProps {
  flavor: Flavor;
  index: number;
}

export function FlavorCard({ flavor, index }: FlavorCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.4,
        delay: index * 0.1,
        ease: [0.45, 0.05, 0.55, 0.95],
      }}
      className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer"
    >
      <img
        src={flavor.image}
        alt={flavor.name}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <h3 className="text-xl font-semibold text-white">{flavor.name}</h3>
        <p className="text-sm text-white/70">{flavor.description}</p>
        <div className="mt-3 flex items-center gap-1.5 text-green-400 text-sm font-medium opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
          <span>Try Now</span>
          <ArrowRight className="w-4 h-4" />
        </div>
      </div>
    </motion.div>
  );
}
