import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail } from 'lucide-react';

export function ContactSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-32 bg-grey-100 dark:bg-grey-800 transition-colors duration-300"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-12">
        <div className="grid lg:grid-cols-[60%_40%] gap-12 lg:gap-16">
          {/* Left - Newsletter */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white">
              Stay in the Loop
            </h2>
            <p className="mt-3 text-grey-600 dark:text-white/60">
              Subscribe for exclusive flavors, promotions, and health tips.
            </p>

            {subscribed ? (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 text-green-500 font-medium"
              >
                Thank you for subscribing!
              </motion.p>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-6 flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="flex-1 px-4 py-3.5 bg-white dark:bg-grey-700 border border-grey-200 dark:border-grey-600 rounded-xl text-black dark:text-white placeholder:text-grey-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                />
                <button
                  type="submit"
                  className="px-6 py-3.5 bg-green-500 text-white font-semibold rounded-pill hover:bg-green-600 hover:scale-[1.02] active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
            )}

            {/* App Download */}
            <div className="mt-12">
              <h3 className="text-xl font-semibold text-black dark:text-white">
                Get the App
              </h3>
              <p className="mt-1 text-grey-600 dark:text-white/60 text-sm">
                Order ahead, track deliveries, and earn rewards.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <button className="inline-flex items-center gap-2 px-5 py-3 bg-black dark:bg-white text-white dark:text-black rounded-xl font-medium text-sm hover:opacity-90 transition-opacity cursor-pointer">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.1 22C7.79 22.05 6.8 20.68 5.96 19.47C4.25 16.91 2.94 12.73 4.7 9.39C5.57 7.76 7.13 6.72 8.82 6.7C10.1 6.67 11.32 7.59 12.11 7.59C12.89 7.59 14.37 6.49 15.92 6.65C16.57 6.68 18.39 6.93 19.56 8.63C19.47 8.69 17.39 9.89 17.41 12.47C17.44 15.52 20.06 16.58 20.09 16.6C20.06 16.67 19.67 18.04 18.71 19.5ZM13 3.5C13.73 2.67 14.94 2.04 15.94 2C16.07 3.17 15.6 4.35 14.9 5.19C14.21 6.04 13.07 6.7 11.95 6.61C11.8 5.46 12.36 4.26 13 3.5Z"/>
                  </svg>
                  App Store
                </button>
                <button className="inline-flex items-center gap-2 px-5 py-3 bg-black dark:bg-white text-white dark:text-black rounded-xl font-medium text-sm hover:opacity-90 transition-opacity cursor-pointer">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3 20.5V3.5C3 2.91 3.34 2.39 3.84 2.15L13.69 12L3.84 21.85C3.34 21.6 3 21.09 3 20.5ZM16.81 15.12L6.05 21.34L14.54 12.85L16.81 15.12ZM20.16 10.81C20.5 11.08 20.75 11.5 20.75 12C20.75 12.5 20.5 12.92 20.16 13.19L17.89 14.5L15.39 12L17.89 9.5L20.16 10.81ZM6.05 2.66L16.81 8.88L14.54 11.15L6.05 2.66Z"/>
                  </svg>
                  Google Play
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right - Info & CTAs */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-8"
          >
            {/* Store Locator */}
            <div className="bg-white dark:bg-grey-700 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-black dark:text-white mb-3">
                Find Us
              </h3>
              <p className="text-sm text-grey-600 dark:text-white/60 mb-4">
                Visit one of our retail locations or find FrostByte at a store near you.
              </p>
              <button className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-black dark:border-white text-black dark:text-white font-semibold rounded-pill hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all cursor-pointer">
                <MapPin className="w-4 h-4" />
                Find a Store Near You
              </button>
            </div>

            {/* Contact Info */}
            <div className="bg-white dark:bg-grey-700 rounded-2xl p-6 space-y-4">
              <h3 className="text-lg font-semibold text-black dark:text-white">
                Contact Us
              </h3>
              <div className="flex items-center gap-3 text-sm text-grey-600 dark:text-white/60">
                <Phone className="w-4 h-4 text-green-500" />
                <span>1-800-FROSTBYTE</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-grey-600 dark:text-white/60">
                <Mail className="w-4 h-4 text-green-500" />
                <span>hello@frostbyte.com</span>
              </div>
            </div>

            {/* Social */}
            <div className="bg-white dark:bg-grey-700 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-black dark:text-white mb-4">
                Follow Us
              </h3>
              <div className="flex gap-4">
                {['Instagram', 'Twitter', 'Facebook'].map((social) => (
                  <button
                    key={social}
                    className="w-10 h-10 rounded-full bg-grey-100 dark:bg-grey-600 flex items-center justify-center hover:bg-green-500 hover:text-white transition-all cursor-pointer group"
                    aria-label={social}
                  >
                    {social === 'Instagram' && (
                      <svg className="w-5 h-5 text-grey-600 dark:text-white/60 group-hover:text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                      </svg>
                    )}
                    {social === 'Twitter' && (
                      <svg className="w-5 h-5 text-grey-600 dark:text-white/60 group-hover:text-white" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                      </svg>
                    )}
                    {social === 'Facebook' && (
                      <svg className="w-5 h-5 text-grey-600 dark:text-white/60 group-hover:text-white" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
