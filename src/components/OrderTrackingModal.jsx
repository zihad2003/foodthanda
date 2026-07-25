import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Truck, Snowflake, Thermometer, MapPin, Phone, Clock, ShieldCheck, Sparkles } from 'lucide-react';

export function OrderTrackingModal({ order, onClose }) {
  const [currentStep, setCurrentStep] = useState(2); // Step 2: Rider Dispatched
  const [liveBoxTemp, setLiveBoxTemp] = useState(-2.8);

  // Fluctuate temperature live
  useEffect(() => {
    const interval = setInterval(() => {
      const delta = (Math.random() * 0.3 - 0.15).toFixed(1);
      setLiveBoxTemp((prev) => +(parseFloat(prev) + parseFloat(delta)).toFixed(1));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  if (!order) return null;

  const STEPS = [
    { title: 'Order Received', desc: 'Verified & sent to cold warehouse', icon: CheckCircle2, time: order.createdAt },
    { title: 'Packed in -5°C Thermal Box', desc: 'Cryogenic cold packs sealed', icon: Snowflake, time: '10:32 AM' },
    { title: 'Rider Dispatched (Insulated Carrier)', desc: 'En route with cold box', icon: Truck, time: '10:35 AM' },
    { title: 'Arriving at Destination', desc: 'Gulshan 2, Dhaka', icon: MapPin, time: 'ETA 10:45 AM' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-dark/70 backdrop-blur-sm animate-fadeIn" role="dialog" aria-modal="true" aria-labelledby="tracking-title">
      <div className="bg-white border border-iceSurface-muted rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl relative flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-brand-dark via-[#004E64] to-brand-primary text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20 shadow-frost">
              <Truck className="w-6 h-6 text-brand-highlight animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 id="tracking-title" className="text-xl font-extrabold">Live Order Tracking</h2>
                <span className="bg-brand-highlight text-brand-dark text-xs font-bold px-2.5 py-0.5 rounded-full">
                  ACTIVE COLD
                </span>
              </div>
              <p className="text-xs text-cyan-100 font-light">
                Order ID: <strong className="font-mono text-brand-highlight">{order.orderId}</strong>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 text-white transition-colors focus-visible:ring-2 focus-visible:ring-brand-highlight"
            aria-label="Close tracking view"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Live Box Temperature Sensor Card */}
          <div className="bg-gradient-to-br from-brand-dark to-[#003B4A] text-white p-5 rounded-2xl border border-brand-highlight/30 shadow-frost flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand-primary/40 flex items-center justify-center border border-brand-highlight/40">
                <Thermometer className="w-5 h-5 text-brand-highlight animate-bounce" />
              </div>
              <div>
                <span className="text-xs text-cyan-200 uppercase tracking-wider block font-semibold">
                  Carrier Thermal Sensor Status
                </span>
                <span className="text-sm font-bold text-white">
                  Preservation Box #402
                </span>
              </div>
            </div>

            <div className="text-center sm:text-right">
              <div className="text-3xl font-extrabold text-brand-highlight font-mono">
                {liveBoxTemp}°C
              </div>
              <span className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1 justify-center sm:justify-end">
                <ShieldCheck className="w-3.5 h-3.5" />
                Zero-Thaw Guaranteed
              </span>
            </div>
          </div>

          {/* Stepper Progress */}
          <div className="space-y-4">
            <h3 className="text-xs font-extrabold text-slateText-primary uppercase tracking-wider">
              Delivery Progress
            </h3>

            <div className="relative pl-6 border-l-2 border-brand-secondary/30 space-y-6">
              {STEPS.map((step, idx) => {
                const Icon = step.icon;
                const isDone = idx <= currentStep;
                const isCurrent = idx === currentStep;

                return (
                  <div key={idx} className="relative flex items-start justify-between gap-4">
                    {/* Circle Dot */}
                    <div
                      className={`absolute -left-[31px] top-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        isCurrent
                          ? 'bg-brand-highlight text-brand-dark ring-4 ring-brand-highlight/30 animate-pulse'
                          : isDone
                          ? 'bg-brand-primary text-white'
                          : 'bg-iceSurface-muted text-slateText-muted'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </div>

                    <div>
                      <h4 className={`text-sm font-bold ${isDone ? 'text-slateText-primary' : 'text-slateText-muted'}`}>
                        {step.title}
                      </h4>
                      <p className="text-xs text-slateText-muted font-medium">
                        {step.desc}
                      </p>
                    </div>

                    <span className="text-xs font-semibold text-brand-primary bg-iceSurface-raised px-2.5 py-1 rounded-md border border-iceSurface-muted">
                      {step.time}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Rider Details Card */}
          <div className="bg-iceSurface-raised border border-iceSurface-muted rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-brand-primary text-white flex items-center justify-center font-bold text-lg shadow-sm">
                RA
              </div>
              <div>
                <h4 className="text-sm font-bold text-slateText-primary">Rahim Ahmed</h4>
                <p className="text-xs text-slateText-muted">foodThanda Cold Express Rider • Insulating Carrier</p>
              </div>
            </div>
            <a
              href="tel:01700000000"
              className="bg-brand-primary hover:bg-brand-secondary text-white p-2.5 rounded-full flex items-center justify-center transition-colors shadow-sm focus-visible:ring-2 focus-visible:ring-brand-highlight min-w-[44px] min-h-[44px]"
              aria-label="Call Rider Rahim Ahmed"
            >
              <Phone className="w-4 h-4" />
            </a>
          </div>

          {/* Items Summary */}
          <div className="border-t border-iceSurface-muted pt-4 space-y-2 text-xs">
            <div className="flex justify-between font-bold text-slateText-primary">
              <span>Delivering To:</span>
              <span className="text-brand-primary">{order.address}</span>
            </div>
            <div className="flex justify-between text-slateText-muted">
              <span>Payment Mode:</span>
              <span className="uppercase font-semibold text-slateText-primary">{order.paymentMethod}</span>
            </div>
            <div className="flex justify-between font-extrabold text-slateText-primary text-sm pt-2 border-t border-iceSurface-muted">
              <span>Total Paid:</span>
              <span className="text-brand-primary">৳{order.grandTotal} BDT</span>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-iceSurface-raised border-t border-iceSurface-muted text-center">
          <button
            onClick={onClose}
            className="w-full bg-brand-primary hover:bg-brand-secondary active:scale-95 text-white font-bold py-3 px-6 rounded-full transition-all shadow-frost focus-visible:ring-2 focus-visible:ring-brand-highlight min-h-[44px]"
          >
            Back to Storefront Shopping
          </button>
        </div>
      </div>
    </div>
  );
}
