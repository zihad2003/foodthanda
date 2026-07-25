import React from 'react';
import { X, Trash2, Plus, Minus, Snowflake, ShoppingBag, ArrowRight, ShieldAlert, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';

export function CartDrawer({ onProceedToCheckout }) {
  const {
    cart,
    totalItems,
    subtotal,
    coldPackagingFee,
    rawPackagingFee,
    freePackagingThreshold,
    maxOrderLimit,
    grandTotal,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  if (!isCartOpen) return null;

  const progressToFreePackaging = Math.min(
    100,
    (subtotal / freePackagingThreshold) * 100
  );
  const remainingForFree = Math.max(0, freePackagingThreshold - subtotal);
  const isOverWeightLimit = grandTotal > maxOrderLimit;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true" aria-label="Shopping Basket">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-brand-dark/50 backdrop-blur-xs transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white border-l border-iceSurface-muted shadow-2xl flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-4 sm:p-6 bg-gradient-to-r from-brand-dark to-brand-primary text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center border border-white/20">
                <Snowflake className="w-5 h-5 text-brand-highlight animate-spin-slow" />
              </div>
              <div>
                <h2 className="text-lg font-bold">Cold Express Basket</h2>
                <p className="text-xs text-cyan-100 font-light">
                  {totalItems} {totalItems === 1 ? 'item' : 'items'} in cryo-insulated box
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-full hover:bg-white/10 text-white transition-colors focus-visible:ring-2 focus-visible:ring-brand-highlight"
              aria-label="Close basket drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Insulation Packaging Progress Bar */}
          <div className="bg-iceSurface-raised p-4 border-b border-iceSurface-muted">
            <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
              <span className="text-slateText-primary flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-brand-primary" />
                {remainingForFree === 0 ? (
                  <span className="text-emerald-700 font-bold">🎉 FREE Cold Insulation Box Unlocked!</span>
                ) : (
                  <span>Add <strong className="text-brand-primary">৳{remainingForFree}</strong> more for FREE packaging</span>
                )}
              </span>
              <span className="text-brand-primary font-bold">{Math.round(progressToFreePackaging)}%</span>
            </div>
            <div className="w-full bg-iceSurface-muted rounded-full h-2 overflow-hidden">
              <div
                className="bg-gradient-to-r from-brand-secondary to-brand-highlight h-full rounded-full transition-all duration-300"
                style={{ width: `${progressToFreePackaging}%` }}
              />
            </div>
          </div>

          {/* Cart Item List / Empty State */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-20 h-20 bg-iceSurface-raised rounded-full flex items-center justify-center text-brand-primary border border-iceSurface-muted shadow-inner">
                  <ShoppingBag className="w-10 h-10" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slateText-primary">
                    Your basket is empty
                  </h3>
                  <p className="text-xs text-slateText-muted mt-1 max-w-xs">
                    Explore our ice-chilled beverages, ice cream tubs, and frozen delights!
                  </p>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="bg-brand-primary hover:bg-brand-secondary active:scale-95 text-white text-xs font-bold px-6 py-3 rounded-full shadow-frost transition-all min-h-[44px]"
                >
                  Explore Chilled Catalog
                </button>
              </div>
            ) : (
              cart.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex items-center gap-3 p-3 bg-iceSurface-raised rounded-2xl border border-iceSurface-muted hover:border-brand-secondary/40 transition-colors"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-16 h-16 object-cover rounded-xl bg-white border border-iceSurface-muted"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-slateText-primary truncate">
                      {product.name}
                    </h4>
                    <span className="text-[11px] text-brand-secondary font-medium block">
                      {product.weight} • {product.temp}
                    </span>
                    <div className="text-sm font-extrabold text-brand-primary mt-1">
                      ৳{product.price * quantity}
                    </div>
                  </div>

                  {/* Quantity Controller */}
                  <div className="flex items-center gap-1.5 bg-white border border-iceSurface-muted rounded-full p-1">
                    <button
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      className="w-7 h-7 rounded-full bg-iceSurface-raised hover:bg-iceSurface-muted text-slateText-primary flex items-center justify-center transition-colors min-h-[32px] min-w-[32px]"
                      aria-label={`Decrease ${product.name}`}
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-5 text-center text-xs font-bold text-slateText-primary">
                      {quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      className="w-7 h-7 rounded-full bg-brand-primary text-white hover:bg-brand-secondary flex items-center justify-center transition-colors min-h-[32px] min-w-[32px]"
                      aria-label={`Increase ${product.name}`}
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(product.id)}
                    className="text-slateText-muted hover:text-errorRed p-1 rounded-lg transition-colors focus-visible:ring-2 focus-visible:ring-errorRed"
                    aria-label={`Remove ${product.name}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Footer Checkout Summary */}
          {cart.length > 0 && (
            <div className="p-4 sm:p-6 bg-white border-t border-iceSurface-muted space-y-3 shadow-lg">
              <div className="space-y-1.5 text-xs text-slateText-primary">
                <div className="flex justify-between">
                  <span className="text-slateText-muted">Items Subtotal</span>
                  <span className="font-semibold">৳{subtotal}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slateText-muted flex items-center gap-1">
                    <Snowflake className="w-3 h-3 text-brand-primary" />
                    Cold Insulation Packaging Fee
                  </span>
                  <span className="font-semibold">
                    {coldPackagingFee === 0 ? (
                      <strong className="text-emerald-600 font-bold">FREE</strong>
                    ) : (
                      `৳${coldPackagingFee}`
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-extrabold text-brand-primary pt-2 border-t border-iceSurface-muted">
                  <span>Grand Total (BDT)</span>
                  <span className="text-lg">৳{grandTotal}</span>
                </div>
              </div>

              {/* Overweight/Limit Error Warning */}
              {isOverWeightLimit && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-xs text-errorRed flex items-start gap-2">
                  <ShieldAlert className="w-4 h-4 text-errorRed shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-bold">Maximum Cold Weight Exceeded!</strong>
                    <p className="text-[11px] mt-0.5">
                      Order total exceeds maximum cold delivery weight limit (৳{maxOrderLimit}). Please split your order into multiple cold boxes.
                    </p>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-2 pt-1">
                <button
                  onClick={clearCart}
                  className="px-3 py-3 text-xs font-semibold text-slateText-muted hover:text-errorRed bg-iceSurface-raised hover:bg-red-50 rounded-xl border border-iceSurface-muted transition-colors min-h-[44px]"
                >
                  Clear
                </button>
                <button
                  onClick={onProceedToCheckout}
                  disabled={isOverWeightLimit}
                  className="flex-1 bg-brand-primary hover:bg-brand-secondary active:scale-95 text-white font-bold py-3.5 px-6 rounded-full flex items-center justify-center gap-2 transition-all shadow-frost focus-visible:ring-2 focus-visible:ring-brand-highlight disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px]"
                >
                  <span>Proceed to Cold Express Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
