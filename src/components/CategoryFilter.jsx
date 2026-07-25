import React from 'react';
import { CATEGORIES } from '../data/products.js';
import { Sparkles, Milk, CupSoda, Snowflake, Fish, PieChart } from 'lucide-react';

const ICON_MAP = {
  Sparkles,
  Milk,
  CupSoda,
  Snowflake,
  Fish,
  PieChart,
};

export function CategoryFilter({ selectedCategory, onSelectCategory }) {
  return (
    <div className="my-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-bold text-slateText-primary flex items-center gap-2">
          <span>Categories</span>
          <span className="text-xs bg-iceSurface-raised text-slateText-secondary px-2 py-0.5 rounded-full font-semibold border border-iceSurface-muted">
            Chilled & Frozen
          </span>
        </h2>
        <span className="text-xs text-slateText-muted hidden sm:inline">
          Use arrow keys or click to filter
        </span>
      </div>

      {/* Horizontal Scrollable Category Chips */}
      <div
        className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none focus:outline-none"
        role="tablist"
        aria-label="Product categories"
      >
        {CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          const IconComponent = ICON_MAP[cat.icon] || Sparkles;

          return (
            <button
              key={cat.id}
              role="tab"
              aria-selected={isSelected}
              onClick={() => onSelectCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-150 whitespace-nowrap min-h-[44px] border ${
                isSelected
                  ? 'bg-brand-primary text-white border-brand-primary shadow-frost scale-100'
                  : 'bg-iceSurface-raised text-slateText-primary border-iceSurface-muted hover:bg-white hover:border-brand-secondary active:scale-95'
              }`}
            >
              <IconComponent className={`w-4 h-4 ${isSelected ? 'text-brand-highlight' : 'text-brand-primary'}`} />
              <span>{cat.name}</span>
              <span
                className={`text-[11px] px-2 py-0.5 rounded-full font-extrabold ${
                  isSelected
                    ? 'bg-white/20 text-white'
                    : 'bg-iceSurface-muted text-slateText-muted'
                }`}
              >
                {cat.count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
