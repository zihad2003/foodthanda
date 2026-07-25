import React, { useState, useEffect } from 'react';
import { Snowflake, ShieldCheck, Zap, ThermometerSnowflake, Sparkles } from 'lucide-react';

export function HeroBanner() {
  const [liveTemp, setLiveTemp] = useState(-2.4);

  // Simulate real-time live box temperature fluctuation
  useEffect(() => {
    const interval = setInterval(() => {
      const delta = (Math.random() * 0.4 - 0.2).toFixed(1);
      setLiveTemp((prev) => +(parseFloat(prev) + parseFloat(delta)).toFixed(1));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-brand-dark via-[#004E64] to-brand-primary text-white rounded-3xl my-4 mx-4 sm:mx-6 lg:mx-8 p-6 sm:p-8 lg:p-10 shadow-frost-card border border-brand-primary/30">
      {/* Decorative Frost Background Accents */}
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-brand-highlight/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 -mb-16 w-64 h-64 bg-brand-secondary/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left Column: Hero Copy */}
        <div className="lg:col-span-8 space-y-4">
          <div className="inline-flex items-center gap-2 bg-brand-highlight/15 text-brand-highlight border border-brand-highlight/30 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide">
            <Sparkles className="w-3.5 h-3.5 animate-spin-slow text-brand-highlight" />
            <span>Active Thermal Cryo-Insulation Technology</span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
            100% Cold-Chain Express Food & Grocery Delivery
          </h1>

          <p className="text-sm sm:text-base text-cyan-100 max-w-2xl font-light leading-relaxed">
            Zero thaw guarantee! Your ice creams stay frozen at <span className="font-semibold text-brand-highlight">-18°C</span> and your dairy & drinks arrive crisp at <span className="font-semibold text-brand-highlight">2°C</span> inside custom-built insulated boxes.
          </p>

          {/* Quick Badges */}
          <div className="pt-2 flex flex-wrap gap-4 text-xs font-medium text-white/90">
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur px-3 py-1.5 rounded-lg border border-white/10">
              <Zap className="w-4 h-4 text-brand-highlight" />
              <span>15 Min Cold Delivery</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur px-3 py-1.5 rounded-lg border border-white/10">
              <ShieldCheck className="w-4 h-4 text-brand-highlight" />
              <span>Zero-Thaw Guarantee</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur px-3 py-1.5 rounded-lg border border-white/10">
              <Snowflake className="w-4 h-4 text-brand-highlight" />
              <span>৳20 Cold Insulated Pack</span>
            </div>
          </div>
        </div>

        {/* Right Column: Live Temperature Widget */}
        <div className="lg:col-span-4 flex justify-center lg:justify-end">
          <div className="bg-brand-dark/80 backdrop-blur-md border border-brand-highlight/30 rounded-2xl p-5 w-full max-w-xs text-center shadow-frost text-white relative">
            <div className="absolute -top-3 right-4 bg-brand-highlight text-brand-dark text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Live Sensor
            </div>

            <div className="flex items-center justify-center gap-2 mb-2 text-slate-300 text-xs font-semibold uppercase tracking-wider">
              <ThermometerSnowflake className="w-4 h-4 text-brand-highlight animate-pulse" />
              <span>Box Temp Monitor</span>
            </div>

            <div className="text-4xl font-extrabold text-brand-highlight tracking-tight my-1">
              {liveTemp}°C
            </div>

            <p className="text-[11px] text-cyan-200/80 mb-3">
              Optimal preservation range (-18°C to 4°C)
            </p>

            <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden p-0.5 border border-brand-highlight/20">
              <div className="bg-gradient-to-r from-brand-secondary to-brand-highlight h-full rounded-full w-4/5 animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
