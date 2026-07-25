import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const COLD_PACKAGING_FEE = 20; // ৳20 Cold Packaging Fee
export const FREE_PACKAGING_THRESHOLD = 500; // Free packaging above ৳500
export const MAX_ORDER_LIMIT = 5000; // Simulated cold weight limit ৳5,000

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('foodthanda_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [lastAddedId, setLastAddedId] = useState(null);
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('foodthanda_cart', JSON.stringify(cart));
    } catch (e) {
      console.error('Cart saving failed', e);
    }
  }, [cart]);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const effectivePackagingFee = subtotal >= FREE_PACKAGING_THRESHOLD || subtotal === 0 ? 0 : COLD_PACKAGING_FEE;
  const grandTotal = subtotal > 0 ? subtotal + effectivePackagingFee : 0;

  const addToCart = (product) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex((i) => i.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        return updated;
      }
      return [...prev, { product, quantity: 1 }];
    });

    setLastAddedId(product.id);
    setTimeout(() => setLastAddedId(null), 800);
    setAnnouncement(`Added ${product.name} to cold basket. Total items: ${totalItems + 1}`);
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
    setAnnouncement(`Updated product quantity to ${newQuantity}`);
  };

  const removeFromCart = (productId) => {
    setCart((prev) => {
      const item = prev.find((i) => i.product.id === productId);
      if (item) {
        setAnnouncement(`Removed ${item.product.name} from basket.`);
      }
      return prev.filter((i) => i.product.id !== productId);
    });
  };

  const clearCart = () => {
    setCart([]);
    setAnnouncement('Cart cleared.');
  };

  const getItemQuantity = (productId) => {
    const found = cart.find((item) => item.product.id === productId);
    return found ? found.quantity : 0;
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        totalItems,
        subtotal,
        coldPackagingFee: effectivePackagingFee,
        rawPackagingFee: COLD_PACKAGING_FEE,
        freePackagingThreshold: FREE_PACKAGING_THRESHOLD,
        maxOrderLimit: MAX_ORDER_LIMIT,
        grandTotal,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        getItemQuantity,
        lastAddedId,
        announcement,
      }}
    >
      {children}
      {/* Screen Reader Live Region for WCAG AA compliance */}
      <div
        className="sr-only"
        aria-live="polite"
        aria-atomic="true"
      >
        {announcement}
      </div>
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
