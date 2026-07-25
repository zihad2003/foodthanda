import React, { useState } from 'react';
import { X, Loader2, ShieldCheck, CreditCard, Banknote, Smartphone, MapPin, Phone, User, Snowflake, CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';

export function CheckoutModal({ onClose, onOrderSuccess }) {
  const { grandTotal, cart, coldPackagingFee, subtotal, clearCart } = useCart();
  
  const [address, setAddress] = useState('House 42, Road 11, Block D, Gulshan 2, Dhaka');
  const [phone, setPhone] = useState('01712345678');
  const [customerName, setCustomerName] = useState('Tanvir Ahmed');
  const [paymentMethod, setPaymentMethod] = useState('bkash');
  const [specialInstructions, setSpecialInstructions] = useState('Ring bell and place inside thermal box');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const errs = {};
    if (!customerName.trim()) errs.customerName = 'Name is required';
    if (!phone.trim() || phone.length < 11) errs.phone = 'Valid 11-digit Bangladeshi mobile required';
    if (!address.trim()) errs.address = 'Delivery address is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Simulate 1.5 second cold packaging & order submission state
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      const orderData = {
        orderId: `FT-${Math.floor(100000 + Math.random() * 900000)}`,
        customerName,
        phone,
        address,
        paymentMethod,
        items: cart,
        subtotal,
        coldPackagingFee,
        grandTotal,
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      clearCart();
      onOrderSuccess(orderData);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-dark/60 backdrop-blur-sm animate-fadeIn" role="dialog" aria-modal="true" aria-labelledby="checkout-title">
      <div className="bg-white border border-iceSurface-muted rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl relative flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-brand-primary to-brand-secondary text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center border border-white/30">
              <Snowflake className="w-5 h-5 text-brand-highlight animate-spin-slow" />
            </div>
            <div>
              <h2 id="checkout-title" className="text-lg font-bold">Cold Express Checkout</h2>
              <p className="text-xs text-cyan-100 font-light">
                Insulated dispatch • Delivered in 15 mins
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            disabled={isSubmitting}
            className="p-2 rounded-full hover:bg-white/10 text-white transition-colors focus-visible:ring-2 focus-visible:ring-brand-highlight disabled:opacity-50"
            aria-label="Close checkout modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5 flex-1">
          
          {/* Order Summary Strip */}
          <div className="bg-iceSurface-raised border border-iceSurface-muted rounded-2xl p-4 flex items-center justify-between text-xs">
            <div>
              <span className="text-slateText-muted block">Order Total ({cart.length} items)</span>
              <span className="text-lg font-extrabold text-brand-primary">৳{grandTotal} BDT</span>
            </div>
            <span className="bg-cyan-50 border border-brand-secondary/30 text-brand-primary font-bold px-3 py-1 rounded-full flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              Insulated Packaging Ready
            </span>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h3 className="text-xs font-extrabold text-slateText-primary uppercase tracking-wider">
              Customer Information
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slateText-muted mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slateText-muted absolute left-3 top-3" />
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className={`w-full pl-9 pr-3 py-2 text-xs border rounded-xl focus:outline-none ${
                      errors.customerName ? 'border-errorRed focus:ring-1 focus:ring-errorRed' : 'border-iceSurface-muted focus:border-brand-primary'
                    }`}
                    placeholder="Tanvir Ahmed"
                  />
                </div>
                {errors.customerName && <p className="text-[11px] text-errorRed mt-1">{errors.customerName}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slateText-muted mb-1">
                  Bangladeshi Mobile
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slateText-muted absolute left-3 top-3" />
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={`w-full pl-9 pr-3 py-2 text-xs border rounded-xl focus:outline-none ${
                      errors.phone ? 'border-errorRed focus:ring-1 focus:ring-errorRed' : 'border-iceSurface-muted focus:border-brand-primary'
                    }`}
                    placeholder="01712345678"
                  />
                </div>
                {errors.phone && <p className="text-[11px] text-errorRed mt-1">{errors.phone}</p>}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slateText-muted mb-1">
                Cold Delivery Address (Dhaka)
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-brand-primary absolute left-3 top-3" />
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className={`w-full pl-9 pr-3 py-2 text-xs border rounded-xl focus:outline-none ${
                    errors.address ? 'border-errorRed focus:ring-1 focus:ring-errorRed' : 'border-iceSurface-muted focus:border-brand-primary'
                  }`}
                  placeholder="House #, Road #, Area"
                />
              </div>
              {errors.address && <p className="text-[11px] text-errorRed mt-1">{errors.address}</p>}
            </div>
          </div>

          {/* Payment Method Selection */}
          <div className="space-y-2">
            <h3 className="text-xs font-extrabold text-slateText-primary uppercase tracking-wider">
              Select Payment Method
            </h3>
            
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod('bkash')}
                className={`p-3 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-1 min-h-[44px] ${
                  paymentMethod === 'bkash'
                    ? 'border-brand-primary bg-cyan-50 text-brand-primary font-bold shadow-sm ring-2 ring-brand-highlight/40'
                    : 'border-iceSurface-muted bg-white text-slateText-primary hover:border-brand-secondary'
                }`}
              >
                <Smartphone className="w-5 h-5 text-pink-600" />
                <span className="text-xs">bKash</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`p-3 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-1 min-h-[44px] ${
                  paymentMethod === 'card'
                    ? 'border-brand-primary bg-cyan-50 text-brand-primary font-bold shadow-sm ring-2 ring-brand-highlight/40'
                    : 'border-iceSurface-muted bg-white text-slateText-primary hover:border-brand-secondary'
                }`}
              >
                <CreditCard className="w-5 h-5 text-brand-primary" />
                <span className="text-xs">Card / Visa</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('cod')}
                className={`p-3 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-1 min-h-[44px] ${
                  paymentMethod === 'cod'
                    ? 'border-brand-primary bg-cyan-50 text-brand-primary font-bold shadow-sm ring-2 ring-brand-highlight/40'
                    : 'border-iceSurface-muted bg-white text-slateText-primary hover:border-brand-secondary'
                }`}
              >
                <Banknote className="w-5 h-5 text-emerald-600" />
                <span className="text-xs">Cash on Delivery</span>
              </button>
            </div>
          </div>

          {/* Submit Action Button with 1.5s Loading Spinner */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-brand-primary hover:bg-brand-secondary active:scale-95 text-white font-bold py-4 px-6 rounded-full flex items-center justify-center gap-2 transition-all shadow-frost focus-visible:ring-2 focus-visible:ring-brand-highlight disabled:opacity-75 disabled:cursor-not-allowed min-h-[44px] text-sm"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin text-brand-highlight" />
                <span>Sealing Cryo-Thermal Packaging (1.5s)...</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-5 h-5 text-brand-highlight" />
                <span>Confirm Cold Order (৳{grandTotal} BDT)</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
