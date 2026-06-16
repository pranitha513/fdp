import { motion } from 'framer-motion';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionTitle({
  title,
  subtitle,
  align = 'center',
  className,
}: SectionTitleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.45, 0.05, 0.55, 0.95] }}
      className={`${align === 'center' ? 'text-center' : 'text-left'} ${className || ''}`}
    >
      <h2 className="text-[40px] md:text-[64px] font-bold leading-[1.1] tracking-tight text-black dark:text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg md:text-xl text-grey-600 dark:text-white/60 max-w-[600px] mx-auto">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
