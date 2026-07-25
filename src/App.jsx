import React, { useState } from 'react';
import { CartProvider } from './context/CartContext.jsx';
import { NotificationProvider } from './context/NotificationContext.jsx';
import { Header } from './components/Header.jsx';
import { HeroBanner } from './components/HeroBanner.jsx';
import { CategoryFilter } from './components/CategoryFilter.jsx';
import { ProductGrid } from './components/ProductGrid.jsx';
import { ProductDetailModal } from './components/ProductDetailModal.jsx';
import { CartDrawer } from './components/CartDrawer.jsx';
import { CheckoutModal } from './components/CheckoutModal.jsx';
import { OrderTrackingModal } from './components/OrderTrackingModal.jsx';
import { Footer } from './components/Footer.jsx';

function MainStorefront() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('Gulshan 2, Dhaka');
  
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [activeOrder, setActiveOrder] = useState(null);

  const handleOrderSuccess = (orderData) => {
    setIsCheckoutOpen(false);
    setActiveOrder(orderData);
  };

  const handleResetSearch = () => {
    setSearchQuery('');
    setSelectedCategory('all');
  };

  return (
    <div className="min-h-screen flex flex-col bg-iceSurface-base text-slateText-primary selection:bg-brand-highlight selection:text-brand-dark">
      {/* Header Navigation Bar */}
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedLocation={selectedLocation}
        setSelectedLocation={setSelectedLocation}
      />

      <main className="flex-1">
        {/* Cold-Chain Promise Hero Banner */}
        <HeroBanner />

        {/* Category Scroll Filter */}
        <CategoryFilter
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        {/* Product Grid Catalog */}
        <ProductGrid
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          onResetSearch={handleResetSearch}
          onQuickView={setQuickViewProduct}
        />
      </main>

      {/* Cart Drawer */}
      <CartDrawer
        onProceedToCheckout={() => setIsCheckoutOpen(true)}
      />

      {/* Quick View Product Modal */}
      {quickViewProduct && (
        <ProductDetailModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}

      {/* Checkout Modal Simulation */}
      {isCheckoutOpen && (
        <CheckoutModal
          onClose={() => setIsCheckoutOpen(false)}
          onOrderSuccess={handleOrderSuccess}
        />
      )}

      {/* Live Order Tracking Modal */}
      {activeOrder && (
        <OrderTrackingModal
          order={activeOrder}
          onClose={() => setActiveOrder(null)}
        />
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <NotificationProvider>
        <MainStorefront />
      </NotificationProvider>
    </CartProvider>
  );
}
