import { motion } from 'framer-motion';
import { Leaf, Zap, CheckCircle, Recycle } from 'lucide-react';
import type { Benefit } from '@/data';

const iconMap: Record<string, React.ReactNode> = {
  leaf: <Leaf className="w-10 h-10" />,
  zap: <Zap className="w-10 h-10" />,
  'check-circle': <CheckCircle className="w-10 h-10" />,
  recycle: <Recycle className="w-10 h-10" />,
};

interface BenefitCardProps {
  benefit: Benefit;
  index: number;
}

export function BenefitCard({ benefit, index }: BenefitCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.15,
        ease: [0.45, 0.05, 0.55, 0.95],
      }}
      className="bg-white dark:bg-grey-800 rounded-2xl p-8 transition-transform duration-300 hover:-translate-y-0.5"
    >
      <div className="text-green-500">{iconMap[benefit.icon]}</div>
      <h3 className="mt-4 text-xl font-semibold text-black dark:text-white">
        {benefit.title}
      </h3>
      <p className="mt-2 text-grey-600 dark:text-white/60 leading-relaxed">
        {benefit.description}
      </p>
    </motion.div>
  );
}
