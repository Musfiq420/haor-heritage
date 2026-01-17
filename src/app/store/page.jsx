'use client'

import { useMemo, useState } from 'react';
import { products, categories } from '@/lib/products';
import { filterProducts, sortProducts } from '@/lib/utils';
import ProductCard from '@/components/ProductCard';
import Filters from '@/components/Filters';
import { FiFilter, FiX } from 'react-icons/fi';

export default function StorePage() {
  const [filters, setFilters] = useState({ category: 'all' });
  const [sort, setSort] = useState('featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filtered = useMemo(() => filterProducts(products, filters), [filters]);
  const results = useMemo(() => sortProducts(filtered, sort), [filtered, sort]);

  const handleFilterChange = (v) => {
    setFilters(v);
    setSort(v.sort);
    // Close mobile filters after applying
    if (mobileFiltersOpen) {
      setMobileFiltersOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-background mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between border-b border-border pb-6">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">বাজার</h1>
        
        <div className="flex items-center">
          <div className="text-sm text-foreground mr-4 hidden sm:block">
            {results.length} টি পণ্য পাওয়া গেছ
          </div>
          <button
            type="button"
            className="-m-2 ml-4 p-2 text-muted hover:text-foreground sm:ml-6 lg:hidden"
            onClick={() => setMobileFiltersOpen(true)}
          >
            <span className="sr-only">ফিল্টার</span>
            <FiFilter className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="pt-6 pb-12 lg:grid lg:grid-cols-4 lg:gap-x-8">
        {/* Mobile filter dialog */}
        <div className={`fixed inset-0 z-40 lg:hidden ${mobileFiltersOpen ? 'block' : 'hidden'}`}>
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setMobileFiltersOpen(false)} />
          <div className="fixed inset-y-0 left-0 z-50 flex w-full max-w-xs flex-col overflow-y-auto bg-surface py-4 pb-12 shadow-xl border-r border-border">
            <div className="flex items-center justify-between px-4">
              <h2 className="text-lg font-medium text-foreground">ফিল্টার</h2>
              <button
                type="button"
                className="-mr-2 flex h-10 w-10 items-center justify-center rounded-md bg-surface p-2 text-muted hover:text-foreground"
                onClick={() => setMobileFiltersOpen(false)}
              >
                <span className="sr-only">বন্ধ করুন</span>
                <FiX className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>

            {/* Filters */}
            <div className="mt-4 border-t border-border">
              <Filters 
                categories={categories} 
                value={{ ...filters, sort }} 
                onChange={handleFilterChange} 
                isMobile={true}
              />
            </div>
          </div>
        </div>

        {/* Desktop sidebar */}
        <div className="hidden lg:block">
          <h2 className="text-lg font-medium text-foreground mb-4">ফিল্টার করুন</h2>
          <Filters 
            categories={categories} 
            value={{ ...filters, sort }} 
            onChange={handleFilterChange} 
            isMobile={false}
          />
        </div>

        {/* Product grid */}
        <div className="mt-6 lg:col-span-3 lg:mt-0">
          {results.length > 0 ? (
            <div className="grid grid-cols-1 gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 xl:gap-x-8">
              {results.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 border-2 border-dashed border-border rounded-2xl bg-surface/50">
              <h3 className="text-lg font-medium text-foreground">কোন পণ্য পাওয়া যায়নি</h3>
              <p className="mt-2 text-sm text-muted text-center max-w-sm">
                অনুসন্ধান করে চেষ্টা করুন কিংবা বিভাগ পরিবর্তন করুন।
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}