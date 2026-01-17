'use client';

import { useState, useEffect } from 'react';

const FilterSection = ({ title, children, isMobile = false }) => (
  <div className={`${!isMobile ? 'border-b border-border pb-6 mb-6' : 'py-2'}`}>
    <h3 className={`${isMobile ? 'text-sm font-medium text-foreground' : '-mx-2 -my-3'}`}>
      {isMobile ? (
        <span className="font-medium text-foreground">{title}</span>
      ) : (
        <button
          type="button"
          className="flex w-full items-center justify-between bg-surface px-2 py-3 text-muted hover:text-foreground"
        >
          <span className="font-medium text-foreground">{title}</span>
        </button>
      )}
    </h3>
    <div className="pt-4">
      <div className="space-y-4">{children}</div>
    </div>
  </div>
);

export default function Filters({ categories = [], value = {}, onChange, isMobile = false }) {
  const v = {
    query: '',
    category: 'all',
    minPrice: '',
    maxPrice: '',
    organic: false,
    inStock: false,
    sort: 'featured',
    ...value,
  };

  // FIX 1: Filter 'all' from incoming categories to prevent duplication (e.g. ['all', 'vegetables'] -> 'all', 'all' problem)
  const cleanCategories = categories.filter(c => c !== 'all');

  const [priceRange, setPriceRange] = useState({
    min: v.minPrice || '',
    max: v.maxPrice || ''
  });
  
  // Sync priceRange if parent props change externally (e.g. clear filters)
  useEffect(() => {
     setPriceRange({
        min: v.minPrice || '',
        max: v.maxPrice || ''
     });
  }, [v.minPrice, v.maxPrice]);

  const update = (patch) => {
    onChange?.({ ...v, ...patch });
  };

  const handlePriceChange = (type, val) => {
    const newRange = { ...priceRange, [type]: val };
    setPriceRange(newRange);
    
    if ((!newRange.min || !isNaN(newRange.min)) && (!newRange.max || !isNaN(newRange.max))) {
      update({
        minPrice: newRange.min ? Number(newRange.min) : '',
        maxPrice: newRange.max ? Number(newRange.max) : ''
      });
    }
  };

  const clearFilters = () => {
    update({
      query: '',
      category: 'all',
      minPrice: '',
      maxPrice: '',
      organic: false,
      inStock: false,
      sort: 'featured'
    });
    setPriceRange({ min: '', max: '' });
  };

  const hasActiveFilters = 
    v.query || 
    v.category !== 'all' || 
    v.minPrice || 
    v.maxPrice || 
    v.organic || 
    v.inStock ||
    v.sort !== 'featured';

  return (
    <div className={isMobile ? 'space-y-4' : 'space-y-6'}>      
      {/* Search */}
      <FilterSection title="Search">
        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
             <svg className="h-5 w-5 text-muted" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" clipRule="evenodd" />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Search products..."
            value={v.query}
            onChange={(e) => update({ query: e.target.value })}
            className="block w-full rounded-lg border border-border bg-surface py-2 pl-10 text-foreground ring-1 ring-border placeholder:text-muted focus:ring-2 focus:ring-primary focus:border-transparent sm:text-sm sm:leading-6"
          />
        </div>
      </FilterSection>

      {/* Categories */}
      <FilterSection title="Categories">
        <div className="space-y-3">
          {/* All Option */}
          <div className="flex items-center">
            <input
              // FIX 2: Added unique ID suffix (mobile/desktop) so inputs don't conflict
              id={`cat-all-${isMobile ? 'mobile' : 'desktop'}`}
              name="category"
              type="radio"
              // FIX 3: Added accent-primary so the dot turns green when selected
              className="h-4 w-4 rounded-full border-border text-primary focus:ring-primary accent-primary" 
              checked={v.category === 'all'}
              onChange={() => update({ category: 'all' })}
            />
            <label htmlFor={`cat-all-${isMobile ? 'mobile' : 'desktop'}`} className="ml-3 text-sm text-foreground cursor-pointer">
              All Categories
            </label>
          </div>
          
          {/* Dynamic Categories */}
          {cleanCategories.map((category) => (
            <div key={category} className="flex items-center">
              <input
                id={`cat-${category}-${isMobile ? 'mobile' : 'desktop'}`}
                name="category"
                type="radio"
                className="h-4 w-4 rounded-full border-border text-primary focus:ring-primary accent-primary"
                checked={v.category === category}
                onChange={() => update({ category })}
              />
              <label htmlFor={`cat-${category}-${isMobile ? 'mobile' : 'desktop'}`} className="ml-3 text-sm text-foreground cursor-pointer">
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </label>
            </div>
          ))}
        </div>
      </FilterSection>

      {/* Price Range */}
      <FilterSection title="Price range">
        <div className="space-y-4">
          <div className="flex space-x-4">
            <div className="w-1/2">
              <label htmlFor={`min-price-${isMobile ? 'mobile' : 'desktop'}`} className="block text-sm font-medium text-foreground">
                Min
              </label>
              <div className="mt-1">
                <input
                  type="number"
                  id={`min-price-${isMobile ? 'mobile' : 'desktop'}`}
                  placeholder="0"
                  value={priceRange.min}
                  onChange={(e) => handlePriceChange('min', e.target.value)}
                  className="block w-full rounded-lg border border-border bg-surface text-foreground shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
                />
              </div>
            </div>
            <div className="w-1/2">
              <label htmlFor={`max-price-${isMobile ? 'mobile' : 'desktop'}`} className="block text-sm font-medium text-foreground">
                Max
              </label>
              <div className="mt-1">
                <input
                  type="number"
                  id={`max-price-${isMobile ? 'mobile' : 'desktop'}`}
                  placeholder="100"
                  value={priceRange.max}
                  onChange={(e) => handlePriceChange('max', e.target.value)}
                  className="block w-full rounded-lg border border-border bg-surface text-foreground shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
                />
              </div>
            </div>
          </div>
        </div>
      </FilterSection>

      {/* Filters */}
      <FilterSection title="Filters">
        <div className="space-y-4">
          <div className="flex items-center">
            <input
              id={`organic-${isMobile ? 'mobile' : 'desktop'}`}
              type="checkbox"
              className="h-4 w-4 rounded border-border text-primary focus:ring-primary accent-primary"
              checked={!!v.organic}
              onChange={(e) => update({ organic: e.target.checked })}
            />
            <label htmlFor={`organic-${isMobile ? 'mobile' : 'desktop'}`} className="ml-3 text-sm text-foreground cursor-pointer">
              Organic only
            </label>
          </div>
          <div className="flex items-center">
            <input
              id={`in-stock-${isMobile ? 'mobile' : 'desktop'}`}
              type="checkbox"
              className="h-4 w-4 rounded border-border text-primary focus:ring-primary accent-primary"
              checked={!!v.inStock}
              onChange={(e) => update({ inStock: e.target.checked })}
            />
            <label htmlFor={`in-stock-${isMobile ? 'mobile' : 'desktop'}`} className="ml-3 text-sm text-foreground cursor-pointer">
              In stock only
            </label>
          </div>
        </div>
      </FilterSection>

      {/* Sort */}
      <FilterSection title="Sort by">
        <div className="space-y-2">
          {[
            { value: 'featured', label: 'Featured' },
            { value: 'price-asc', label: 'Price: Low to High' },
            { value: 'price-desc', label: 'Price: High to Low' },
            { value: 'rating-desc', label: 'Highest Rated' },
            { value: 'name-asc', label: 'Alphabetical (A-Z)' },
          ].map((option) => (
            <div key={option.value} className="flex items-center">
              <input
                id={`sort-${option.value}-${isMobile ? 'mobile' : 'desktop'}`}
                name="sort"
                type="radio"
                className="h-4 w-4 border-border text-primary focus:ring-primary accent-primary"
                checked={v.sort === option.value}
                onChange={() => update({ sort: option.value })}
              />
              <label htmlFor={`sort-${option.value}-${isMobile ? 'mobile' : 'desktop'}`} className="ml-3 text-sm text-foreground cursor-pointer">
                {option.label}
              </label>
            </div>
          ))}
        </div>
      </FilterSection>

      {/* Clear filters */}
      {hasActiveFilters && (
        <div className="pt-2">
          <button
            type="button"
            onClick={clearFilters}
            className="text-sm font-medium text-primary hover:text-primary-hover"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}