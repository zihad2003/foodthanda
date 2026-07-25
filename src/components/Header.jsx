import React, { useRef, useEffect } from 'react';
import { Snowflake, Search, ShoppingBag, MapPin, X, Thermometer } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';

export function Header({ searchQuery, setSearchQuery, selectedLocation, setSelectedLocation }) {
  const { totalItems, setIsCartOpen, lastAddedId } = useCart();
  const searchInputRef = useRef(null);

  // Keyboard shortcut '/' to focus search bar
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === '/' && document.activeElement !== searchInputRef.current) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-iceSurface-base/95 backdrop-blur-md border-b border-iceSurface-muted shadow-sm transition-colors duration-200">
      {/* Top Banner Notice */}
      <div className="bg-brand-dark text-brand-highlight text-xs font-semibold py-1.5 px-4 text-center flex items-center justify-center gap-2">
        <Thermometer className="w-3.5 h-3.5 animate-pulse text-brand-highlight" />
        <span>100% Cold-Chain Guarantee: Insulated Cryo-Boxes Active at -18°C & 2°C</span>
        <span className="hidden md:inline bg-brand-primary/40 text-cyan-200 px-2 py-0.5 rounded-full text-[11px]">
          Dhaka Express Delivery
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
        {/* Brand Logo & Icy Icon */}
        <div className="flex items-center gap-3">
          <a
            href="#"
            className="flex items-center gap-2.5 group focus-visible:ring-2 focus-visible:ring-brand-highlight rounded-lg p-1 transition-all"
            aria-label="foodThanda Home - Cold Chain Food Delivery"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-primary via-brand-secondary to-brand-highlight flex items-center justify-center shadow-frost group-hover:scale-105 transition-transform duration-200">
              <Snowflake className="w-6 h-6 text-white animate-spin-slow group-hover:rotate-180 transition-transform duration-700" />
            </div>
            <div>
              <div className="flex items-center">
                <span className="text-2xl font-bold tracking-tight text-brand-primary font-sans">
                  food
                </span>
                <span className="text-2xl font-extrabold tracking-tight text-brand-secondary">
                  Thanda
                </span>
                <span className="text-xs bg-brand-highlight/20 text-brand-primary font-semibold px-1.5 py-0.5 rounded ml-1.5 uppercase tracking-wider border border-brand-highlight/30">
                  ❄️ Cold
                </span>
              </div>
              <p className="text-[11px] font-medium text-slateText-muted leading-none hidden sm:block">
                Chilled & Frozen Express
              </p>
            </div>
          </a>

          {/* Delivery Location Indicator */}
          <div className="hidden lg:flex items-center gap-2 bg-iceSurface-raised border border-iceSurface-muted px-3 py-1.5 rounded-full text-xs text-slateText-primary hover:border-brand-secondary transition-colors cursor-pointer">
            <MapPin className="w-3.5 h-3.5 text-brand-primary" />
            <span className="font-semibold">{selectedLocation}</span>
            <span className="text-brand-secondary font-semibold">• 15 min Express</span>
          </div>
        </div>

        {/* Search Bar with Live Filter */}
        <div className="flex-1 max-w-md mx-2 sm:mx-4">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Search className="w-4 h-4 text-slateText-muted group-focus-within:text-brand-primary transition-colors" />
            </div>
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search ice cream, frozen nuggets, drinks (Press '/' to search)..."
              className="w-full pl-10 pr-9 py-2 text-sm bg-iceSurface-raised text-slateText-primary placeholder-slateText-muted border border-iceSurface-muted rounded-full focus:outline-none focus:border-brand-primary focus:bg-white focus:ring-2 focus:ring-brand-highlight/40 transition-all"
              aria-label="Search cold chain foods"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slateText-muted hover:text-slateText-primary focus:outline-none"
                aria-label="Clear search query"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Dynamic Shopping Bag Indicator */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsCartOpen(true)}
            className={`relative flex items-center justify-center p-2.5 rounded-full bg-brand-primary text-white hover:bg-brand-secondary active:scale-95 transition-all duration-150 shadow-frost min-w-[44px] min-h-[44px] focus-visible:ring-2 focus-visible:ring-brand-highlight ${
              lastAddedId ? 'animate-bounce' : ''
            }`}
            aria-label={`Shopping Basket, ${totalItems} items`}
          >
            <ShoppingBag className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-brand-highlight text-brand-dark font-extrabold text-xs w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-sm transition-transform animate-pulse">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
