import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const navLinks = [
  { label: 'Products', href: '#products' },
  { label: 'Flavors', href: '#flavors' },
  { label: 'Benefits', href: '#benefits' },
  { label: 'Sustainability', href: '#sustainability' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const handleLinkClick = () => {
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 z-[99] md:hidden"
            onClick={onClose}
          />

          {/* Menu Panel */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed top-[80px] left-0 right-0 bg-white dark:bg-black border-b border-grey-200 dark:border-white/10 z-[100] md:hidden shadow-lg"
          >
            <div className="px-5 py-4 space-y-1">
              <div className="flex justify-end mb-2">
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-grey-100 dark:hover:bg-white/10 cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="block py-3 px-4 text-lg font-medium text-black dark:text-white hover:text-green-500 dark:hover:text-green-400 hover:bg-grey-50 dark:hover:bg-white/5 rounded-xl transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 pb-2 space-y-3">
                <a
                  href="#products"
                  onClick={handleLinkClick}
                  className="block w-full text-center bg-green-500 text-white py-3 rounded-pill font-semibold hover:bg-green-600 transition-colors"
                >
                  Order Now
                </a>
                <a
                  href="#contact"
                  onClick={handleLinkClick}
                  className="block w-full text-center border border-black dark:border-white text-black dark:text-white py-3 rounded-pill font-semibold hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
                >
                  Find a Store
                </a>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
