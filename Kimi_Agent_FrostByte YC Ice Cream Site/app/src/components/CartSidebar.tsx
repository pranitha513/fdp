import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCart } from './CartProvider';

export function CartSidebar() {
  const { items, isOpen, setIsOpen, removeItem, updateQuantity, totalPrice } =
    useCart();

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
            className="fixed inset-0 bg-black/50 z-[998]"
            onClick={() => setIsOpen(false)}
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white dark:bg-grey-900 z-[999] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-grey-200 dark:border-white/10">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-black dark:text-white" />
                <h2 className="text-lg font-semibold text-black dark:text-white">
                  Your Cart
                </h2>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-grey-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close cart"
              >
                <X className="w-5 h-5 text-black dark:text-white" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingBag className="w-16 h-16 text-grey-300 dark:text-grey-600 mb-4" />
                  <p className="text-grey-600 dark:text-white/60">
                    Your cart is empty
                  </p>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="mt-4 text-green-500 font-medium hover:underline cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.productId}
                      className="flex gap-4 bg-grey-50 dark:bg-grey-800 rounded-xl p-4"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <h3 className="font-medium text-black dark:text-white text-sm">
                            {item.name}
                          </h3>
                          <button
                            onClick={() => removeItem(item.productId)}
                            className="text-grey-400 hover:text-red-500 transition-colors cursor-pointer"
                            aria-label={`Remove ${item.name}`}
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-green-500 font-semibold text-sm mt-1">
                          ${item.price.toFixed(2)}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() =>
                              updateQuantity(item.productId, item.quantity - 1)
                            }
                            className="w-7 h-7 rounded-full border border-grey-300 dark:border-grey-600 flex items-center justify-center hover:bg-grey-100 dark:hover:bg-grey-700 transition-colors cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-sm font-medium text-black dark:text-white w-6 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.productId, item.quantity + 1)
                            }
                            className="w-7 h-7 rounded-full border border-grey-300 dark:border-grey-600 flex items-center justify-center hover:bg-grey-100 dark:hover:bg-grey-700 transition-colors cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-grey-200 dark:border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-grey-600 dark:text-white/60">
                    Subtotal
                  </span>
                  <span className="text-xl font-bold text-black dark:text-white">
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>
                <button className="w-full bg-green-500 text-white py-3.5 rounded-pill font-semibold hover:bg-green-600 transition-colors cursor-pointer">
                  Checkout
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-full mt-2 text-grey-600 dark:text-white/60 py-2 text-sm hover:text-black dark:hover:text-white transition-colors cursor-pointer"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
