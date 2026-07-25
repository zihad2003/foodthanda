import React, { useState, useMemo } from 'react';
import { ProductCard } from './ProductCard.jsx';
import { PRODUCTS } from '../data/products.js';
import { Filter, SearchX, RotateCcw } from 'lucide-react';

export function ProductGrid({ searchQuery, selectedCategory, onResetSearch, onQuickView }) {
  const [sortBy, setSortBy] = useState('popular');

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'all' || product.category === selectedCategory;

      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.categoryName.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0; // Default popular
    });
  }, [searchQuery, selectedCategory, sortBy]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
      {/* Grid Toolbar & Sorting */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-iceSurface-muted">
        <div>
          <h2 className="text-xl font-bold text-slateText-primary flex items-center gap-2">
            <span>Chilled Fresh Items</span>
            <span className="text-xs bg-brand-primary text-white font-bold px-2.5 py-0.5 rounded-full">
              {filteredProducts.length} Products
            </span>
          </h2>
          {searchQuery && (
            <p className="text-xs text-slateText-muted mt-0.5">
              Showing results matching "<span className="text-brand-primary font-semibold">{searchQuery}</span>"
            </p>
          )}
        </div>

        {/* Sort selector */}
        <div className="flex items-center gap-2">
          <label htmlFor="sort-select" className="text-xs font-semibold text-slateText-muted flex items-center gap-1">
            <Filter className="w-3.5 h-3.5 text-brand-primary" />
            Sort by:
          </label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="text-xs bg-iceSurface-raised border border-iceSurface-muted rounded-lg px-3 py-2 font-semibold text-slateText-primary focus:outline-none focus:ring-2 focus:ring-brand-highlight"
          >
            <option value="popular">Popularity & Rating</option>
            <option value="price-low">Price: Low to High (৳)</option>
            <option value="price-high">Price: High to Low (৳)</option>
          </select>
        </div>
      </div>

      {/* Product Grid Layout */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-iceSurface-raised border border-dashed border-iceSurface-muted rounded-3xl p-12 text-center max-w-lg mx-auto my-8">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 text-brand-primary shadow-sm">
            <SearchX className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slateText-primary mb-1">
            No chilled items found
          </h3>
          <p className="text-xs text-slateText-muted mb-6">
            We couldn't find any products matching your search criteria. Try adjusting your search term or exploring all categories.
          </p>
          <button
            onClick={onResetSearch}
            className="inline-flex items-center gap-2 bg-brand-primary hover:bg-brand-secondary active:scale-95 text-white text-xs font-bold px-5 py-2.5 rounded-full transition-all shadow-frost focus-visible:ring-2 focus-visible:ring-brand-highlight min-h-[44px]"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset All Search Filters</span>
          </button>
        </div>
      )}
    </section>
  );
}
