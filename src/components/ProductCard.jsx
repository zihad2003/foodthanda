import React, { useState } from 'react';
import { Plus, Minus, Snowflake, Zap, Star, Eye, Loader2 } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';

export function ProductCard({ product, onQuickView }) {
  const { addToCart, updateQuantity, getItemQuantity } = useCart();
  const [isLoading, setIsLoading] = useState(false);
  const qtyInCart = getItemQuantity(product.id);

  const handleAdd = (e) => {
    e.stopPropagation();
    setIsLoading(true);
    setTimeout(() => {
      addToCart(product);
      setIsLoading(false);
    }, 200);
  };

  const handleIncrement = (e) => {
    e.stopPropagation();
    updateQuantity(product.id, qtyInCart + 1);
  };

  const handleDecrement = (e) => {
    e.stopPropagation();
    updateQuantity(product.id, qtyInCart - 1);
  };

  return (
    <article
      onClick={() => onQuickView(product)}
      className="group relative bg-white border border-iceSurface-muted rounded-2xl p-4 shadow-sm hover:shadow-frost hover:border-brand-secondary transition-all duration-200 flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-highlight"
      tabIndex={0}
      aria-label={`${product.name}, Price ${product.price} Bangladeshi Taka`}
    >
      {/* Top Badges Layer */}
      <div className="flex items-center justify-between gap-1 mb-2 z-10">
        <span className="inline-flex items-center gap-1 bg-cyan-50 border border-brand-secondary/30 text-brand-primary text-[11px] font-bold px-2.5 py-1 rounded-full">
          <Snowflake className="w-3 h-3 text-brand-secondary" />
          <span>{product.temp}</span>
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slateText-muted bg-iceSurface-raised px-2 py-0.5 rounded-full border border-iceSurface-muted">
          <Zap className="w-3 h-3 text-amber-500" />
          <span>{product.prepTime}</span>
        </span>
      </div>

      {/* Image Thumbnail with Hover Zoom */}
      <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-iceSurface-raised mb-3 flex items-center justify-center">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        {/* Quick View Floating Overlay */}
        <div className="absolute inset-0 bg-brand-dark/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
          <span className="bg-white/90 text-brand-primary font-bold text-xs px-3 py-1.5 rounded-full shadow-md flex items-center gap-1.5 backdrop-blur-sm">
            <Eye className="w-3.5 h-3.5" />
            Quick Detail
          </span>
        </div>
      </div>

      {/* Product Information */}
      <div className="flex-1 space-y-1.5 mb-3">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold text-brand-secondary uppercase tracking-wide">
            {product.categoryName}
          </span>
          <div className="flex items-center gap-1 text-xs text-amber-500 font-semibold">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{product.rating}</span>
          </div>
        </div>

        {/* Title with max 2-line truncation */}
        <h3 className="text-sm font-bold text-slateText-primary line-clamp-2 leading-snug group-hover:text-brand-primary transition-colors">
          {product.name}
        </h3>

        <p className="text-xs text-slateText-muted font-medium">
          {product.weight}
        </p>
      </div>

      {/* Pricing and Cart Actions */}
      <div className="pt-2 border-t border-iceSurface-muted flex items-center justify-between gap-2">
        <div>
          <div className="text-lg font-extrabold text-brand-primary tracking-tight">
            ৳{product.price}
          </div>
          {product.originalPrice && (
            <div className="text-xs text-slateText-muted line-through font-normal">
              ৳{product.originalPrice}
            </div>
          )}
        </div>

        {/* Interactive Add Button OR Quantity Controller */}
        {qtyInCart === 0 ? (
          <button
            onClick={handleAdd}
            disabled={isLoading || !product.inStock}
            className="thanda-add-btn bg-brand-primary hover:bg-brand-secondary active:scale-95 text-white text-xs font-semibold rounded-full px-4 py-2 flex items-center justify-center gap-1.5 transition-all shadow-sm focus-visible:ring-2 focus-visible:ring-brand-highlight min-h-[44px] min-w-[44px]"
            aria-label={`Add ${product.name} to cold basket`}
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin text-white" />
            ) : (
              <>
                <Plus className="w-4 h-4" />
                <span>Add</span>
              </>
            )}
          </button>
        ) : (
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1 bg-brand-primary text-white rounded-full p-1 shadow-sm border border-brand-primary"
          >
            <button
              onClick={handleDecrement}
              className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 active:scale-90 flex items-center justify-center text-white transition-all focus-visible:ring-2 focus-visible:ring-brand-highlight"
              aria-label={`Decrease quantity of ${product.name}`}
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-6 text-center font-bold text-xs" aria-live="polite">
              {qtyInCart}
            </span>
            <button
              onClick={handleIncrement}
              className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 active:scale-90 flex items-center justify-center text-white transition-all focus-visible:ring-2 focus-visible:ring-brand-highlight"
              aria-label={`Increase quantity of ${product.name}`}
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
