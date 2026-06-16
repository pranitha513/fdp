import { motion } from 'framer-motion';
import { SectionTitle } from '@/components/SectionTitle';
import { sustainabilityStats } from '@/data';

export function SustainabilitySection() {
  return (
    <section
      id="sustainability"
      className="py-20 md:py-32 bg-white dark:bg-black"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-12">
        <SectionTitle title="Our Commitment to the Planet" />

        {/* Feature Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-12 relative rounded-2xl overflow-hidden aspect-video"
        >
          <img
            src="/assets/sustainability-hero.jpg"
            alt="Sustainable green farmland"
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h3 className="text-2xl md:text-4xl font-bold text-white">
                Committed to a Better Planet
              </h3>
              <p className="mt-2 text-base md:text-lg text-white/80 max-w-[600px]">
                From farm to cone, we&apos;re dedicated to sustainable practices
                that protect our planet.
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Stats Row */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8">
          {sustainabilityStats.map((stat, index) => (
            <motion.div
              key={stat.label}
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
              <div className="text-3xl md:text-4xl font-bold text-green-500">
                {stat.value}
              </div>
              <div className="mt-1 text-base font-medium text-black dark:text-white">
                {stat.label}
              </div>
              <p className="text-sm text-grey-600 dark:text-white/50 mt-1">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
