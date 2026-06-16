import { motion } from 'framer-motion';

export function YCBannerSection() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="w-full bg-green-500 py-12 md:py-16"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-12 text-center">
        {/* YC Logo */}
        <div className="flex items-center justify-center mb-5">
          <svg
            width="48"
            height="48"
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M24 4L10 18V30H18V22L24 16L30 22V30H38V18L24 4Z"
              fill="#FF6600"
            />
            <text
              x="24"
              y="42"
              textAnchor="middle"
              fill="white"
              fontSize="7"
              fontWeight="bold"
              fontFamily="system-ui"
              letterSpacing="1"
            >
              COMBINATOR
            </text>
          </svg>
        </div>

        <h2 className="text-3xl md:text-5xl font-bold text-white">
          Backed by Y Combinator
        </h2>
        <p className="mt-4 text-lg text-white/80 max-w-[600px] mx-auto">
          FrostByte is proud to be part of the Y Combinator family, joining the
          ranks of the world&apos;s most innovative startups.
        </p>
        <motion.a
          href="#"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex items-center mt-6 px-6 py-3 border-2 border-white text-white font-semibold rounded-pill hover:bg-white hover:text-green-500 transition-colors"
        >
          Learn More About Our Story
        </motion.a>
      </div>
    </motion.section>
  );
}
