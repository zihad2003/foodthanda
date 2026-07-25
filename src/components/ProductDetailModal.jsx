import React, { useEffect } from 'react';
import { X, Snowflake, Zap, Star, Plus, Minus, ShoppingBag, ShieldCheck, Thermometer } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';

export function ProductDetailModal({ product, onClose }) {
  const { addToCart, getItemQuantity, updateQuantity } = useCart();
  const qtyInCart = getItemQuantity(product?.id);

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-dark/60 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div
        className="bg-white border border-iceSurface-muted rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl relative flex flex-col md:flex-row max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-iceSurface-raised hover:bg-iceSurface-muted text-slateText-primary flex items-center justify-center transition-colors focus-visible:ring-2 focus-visible:ring-brand-highlight"
          aria-label="Close detail modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Product Image */}
        <div className="md:w-1/2 relative bg-iceSurface-raised flex items-center justify-center p-6">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-64 md:h-full object-cover rounded-2xl shadow-sm"
          />
          <div className="absolute top-4 left-4 bg-brand-primary text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-md">
            <Snowflake className="w-3.5 h-3.5 text-brand-highlight" />
            <span>{product.temp}</span>
          </div>
        </div>

        {/* Product Details Content */}
        <div className="md:w-1/2 p-6 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold text-brand-secondary uppercase tracking-wider">
                {product.categoryName}
              </span>
              <span className="text-slateText-muted">•</span>
              <div className="flex items-center gap-1 text-xs text-amber-500 font-bold">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{product.rating} ({product.reviewsCount} reviews)</span>
              </div>
            </div>

            <h2 id="product-modal-title" className="text-xl font-bold text-slateText-primary leading-snug">
              {product.name}
            </h2>

            <div className="flex items-center gap-3 my-2 text-xs font-semibold text-slateText-muted">
              <span className="bg-iceSurface-raised px-2.5 py-1 rounded-md border border-iceSurface-muted">
                Weight: {product.weight}
              </span>
              <span className="bg-cyan-50 text-brand-primary px-2.5 py-1 rounded-md border border-brand-secondary/30 flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                {product.prepTime}
              </span>
            </div>

            <p className="text-xs text-slateText-muted leading-relaxed my-3">
              {product.description}
            </p>

            {/* Cold Chain Storage Box */}
            <div className="bg-iceSurface-raised border border-iceSurface-muted rounded-xl p-3 text-xs space-y-1 my-3">
              <div className="flex items-center gap-1.5 font-bold text-brand-primary">
                <ShieldCheck className="w-4 h-4 text-brand-highlight" />
                <span>Cold Preservation Instructions:</span>
              </div>
              <p className="text-slateText-muted pl-5 font-medium">
                {product.nutrition?.storage || 'Store in freezer immediately upon delivery'}
              </p>
            </div>
          </div>

          {/* Pricing & Cart Add Section */}
          <div className="pt-4 border-t border-iceSurface-muted space-y-3">
            <div className="flex items-baseline justify-between">
              <div>
                <span className="text-2xl font-extrabold text-brand-primary">
                  ৳{product.price}
                </span>
                {product.originalPrice && (
                  <span className="text-xs text-slateText-muted line-through ml-2">
                    ৳{product.originalPrice}
                  </span>
                )}
              </div>
              <span className="text-xs text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                In Stock • Cold Packaging Ready
              </span>
            </div>

            {qtyInCart === 0 ? (
              <button
                onClick={() => addToCart(product)}
                className="w-full bg-brand-primary hover:bg-brand-secondary active:scale-95 text-white font-bold py-3 px-6 rounded-full flex items-center justify-center gap-2 transition-all shadow-frost focus-visible:ring-2 focus-visible:ring-brand-highlight min-h-[44px]"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>Add to Cold Basket (৳{product.price})</span>
              </button>
            ) : (
              <div className="flex items-center justify-between bg-iceSurface-raised rounded-full p-1.5 border border-iceSurface-muted">
                <span className="text-xs font-bold text-slateText-primary pl-4">
                  In Basket:
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(product.id, qtyInCart - 1)}
                    className="w-9 h-9 rounded-full bg-white hover:bg-iceSurface-muted text-brand-primary font-bold flex items-center justify-center transition-colors shadow-sm min-h-[44px] min-w-[44px]"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-extrabold text-brand-primary text-sm">
                    {qtyInCart}
                  </span>
                  <button
                    onClick={() => updateQuantity(product.id, qtyInCart + 1)}
                    className="w-9 h-9 rounded-full bg-brand-primary text-white hover:bg-brand-secondary font-bold flex items-center justify-center transition-colors shadow-sm min-h-[44px] min-w-[44px]"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
