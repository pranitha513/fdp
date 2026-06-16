import { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, ShoppingCart, Sun, Moon } from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';
import { useCart } from '@/components/CartProvider';
import { useScrollHeader } from '@/hooks/useScrollHeader';
import { MobileMenu } from '@/components/MobileMenu';
import { cn } from '@/lib/utils';

const navLinks = [
  { label: 'Products', href: '#products' },
  { label: 'Flavors', href: '#flavors' },
  { label: 'Benefits', href: '#benefits' },
  { label: 'Sustainability', href: '#sustainability' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { totalItems, setIsOpen } = useCart();
  const isScrolled = useScrollHeader(100);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <motion.header
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.5 }}
        className={cn(
          'fixed top-0 left-0 right-0 z-[100] h-20 flex items-center transition-all duration-300',
          isScrolled
            ? 'bg-white/95 dark:bg-black/95 backdrop-blur-md border-b border-black/5 dark:border-white/10'
            : 'bg-transparent'
        )}
      >
        <div className="w-full max-w-[1200px] mx-auto px-5 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-black dark:text-white"
            >
              <path
                d="M16 2C12 2 10 5 10 8C10 10 11 12 13 13V16H8C6.9 16 6 16.9 6 18V26C6 27.1 6.9 28 8 28H24C25.1 28 26 27.1 26 26V18C26 16.9 25.1 16 24 16H19V13C21 12 22 10 22 8C22 5 20 2 16 2ZM14 8C14 6.5 15 5 16 5C17 5 18 6.5 18 8C18 9.5 17 10 16 11C15 10 14 9.5 14 8Z"
                fill="currentColor"
              />
              <circle cx="12" cy="20" r="1.5" fill="currentColor" opacity="0.4" />
              <circle cx="16" cy="22" r="1" fill="currentColor" opacity="0.3" />
              <circle cx="20" cy="20" r="1.5" fill="currentColor" opacity="0.4" />
              <rect x="11" y="6" width="2" height="2" rx="0.5" fill="currentColor" opacity="0.5" />
              <rect x="19" y="7" width="1.5" height="1.5" rx="0.3" fill="currentColor" opacity="0.5" />
            </svg>
            <span className="text-xl font-bold text-black dark:text-white">
              FrostByte
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-black dark:text-white hover:text-green-500 dark:hover:text-green-400 transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-500 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Toggle theme"
            >
              <motion.div
                key={theme}
                initial={{ rotate: -180, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                {theme === 'light' ? (
                  <Moon className="w-5 h-5 text-black" />
                ) : (
                  <Sun className="w-5 h-5 text-white" />
                )}
              </motion.div>
            </button>

            {/* Cart */}
            <button
              onClick={() => setIsOpen(true)}
              className="relative w-10 h-10 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Open cart"
            >
              <ShoppingCart className="w-5 h-5 text-black dark:text-white" />
              {totalItems > 0 && (
                <motion.span
                  key={totalItems}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center"
                >
                  {totalItems}
                </motion.span>
              )}
            </button>

            {/* Desktop CTAs */}
            <div className="hidden md:flex items-center gap-2 ml-2">
              <a
                href="#products"
                className="px-5 py-2.5 bg-green-500 text-white text-sm font-semibold rounded-pill hover:bg-green-600 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                Order Now
              </a>
              <a
                href="#contact"
                className="px-5 py-2.5 border border-black dark:border-white text-black dark:text-white text-sm font-semibold rounded-pill hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all"
              >
                Find a Store
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden w-10 h-10 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              <Menu className="w-5 h-5 text-black dark:text-white" />
            </button>
          </div>
        </div>
      </motion.header>

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
}
