import { motion } from 'framer-motion';
import { Leaf, Zap, CheckCircle, Droplets } from 'lucide-react';
import { SectionTitle } from '@/components/SectionTitle';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { BenefitCard } from '@/components/BenefitCard';
import { benefits, stats } from '@/data';

const iconMap: Record<string, React.ReactNode> = {
  leaf: <Leaf className="w-6 h-6" />,
  zap: <Zap className="w-6 h-6" />,
  'check-circle': <CheckCircle className="w-6 h-6" />,
  droplet: <Droplets className="w-6 h-6" />,
};

export function BenefitsSection() {
  return (
    <section
      id="benefits"
      className="py-20 md:py-32 bg-grey-100 dark:bg-grey-800 transition-colors duration-300"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-12">
        <SectionTitle title="Why FrostByte?" subtitle="Ice cream that loves you back" />

        {/* Stats Row */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10">
          {stats.map((stat, index) => {
            const numericValue = parseInt(stat.value.replace(/[^0-9]/g, ''));
            const prefix = stat.value.startsWith('<') ? '< ' : '';
            const suffix = stat.value.includes('g') ? 'g' : stat.value.includes('%') ? '%' : '';
            const rest = stat.value.replace(/[<g%]/g, '').trim();
            const isNumeric = !isNaN(numericValue) && rest === numericValue.toString();

            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.2,
                  ease: [0.45, 0.05, 0.55, 0.95],
                }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-green-500/10 text-green-500 mb-3">
                  {iconMap[stat.icon]}
                </div>
                <div className="text-[42px] md:text-[48px] font-bold text-green-500 leading-none">
                  {isNumeric ? (
                    <AnimatedCounter
                      target={numericValue}
                      prefix={prefix}
                      suffix={suffix}
                      delay={index * 200}
                    />
                  ) : (
                    stat.value
                  )}
                </div>
                <p className="mt-2 text-grey-600 dark:text-white/60 text-sm">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Benefit Cards Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          {benefits.map((benefit, index) => (
            <BenefitCard key={benefit.id} benefit={benefit} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
