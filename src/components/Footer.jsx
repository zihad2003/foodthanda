import React from 'react';
import { Snowflake, ShieldCheck, Thermometer, MapPin, Phone, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-brand-dark text-white border-t border-brand-primary/30 mt-16 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info Column */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-brand-primary flex items-center justify-center">
                <Snowflake className="w-5 h-5 text-brand-highlight" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white font-sans">
                food<span className="text-brand-highlight">Thanda</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              The first 100% active cryogenic cold-chain food & grocery express delivery platform in Bangladesh. Zero thaw guarantee.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-brand-highlight uppercase tracking-wider">
              Cold Categories
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-300">
              <li><a href="#" className="hover:text-brand-highlight transition-colors">Ice Cream & Dairy Tubs</a></li>
              <li><a href="#" className="hover:text-brand-highlight transition-colors">Sub-Zero Cold Drinks</a></li>
              <li><a href="#" className="hover:text-brand-highlight transition-colors">Frozen Meat & Nuggets</a></li>
              <li><a href="#" className="hover:text-brand-highlight transition-colors">Chilled Artisanal Desserts</a></li>
            </ul>
          </div>

          {/* Guarantee Badges */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-brand-highlight uppercase tracking-wider">
              Cold Chain Standard
            </h4>
            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex items-center gap-2 bg-white/5 p-2 rounded-lg border border-white/10">
                <Thermometer className="w-4 h-4 text-brand-highlight shrink-0" />
                <span>Cryogenic Boxes (-18°C)</span>
              </div>
              <div className="flex items-center gap-2 bg-white/5 p-2 rounded-lg border border-white/10">
                <ShieldCheck className="w-4 h-4 text-brand-highlight shrink-0" />
                <span>100% Zero-Thaw Guarantee</span>
              </div>
            </div>
          </div>

          {/* Contact Details */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-brand-highlight uppercase tracking-wider">
              Express Delivery Zones
            </h4>
            <div className="space-y-1.5 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-brand-highlight" />
                <span>Gulshan, Banani, Dhanmondi, Uttara</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-brand-highlight" />
                <span>+880 9612-THANDA (842632)</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-brand-highlight" />
                <span>support@foodthanda.com.bd</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Rights Notice */}
        <div className="pt-6 border-t border-white/10 text-center text-xs text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© 2026 foodThanda Bangladesh Ltd. All Rights Reserved.</span>
          <span className="text-cyan-300">Built with Vite + React + Tailwind CSS • WCAG 2.2 AA Compliant</span>
        </div>
      </div>
    </footer>
  );
}
