'use client'

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/contexts/CartContext';
import { formatCurrency } from '@/lib/utils';
import { FiShoppingBag, FiTrash2, FiArrowRight } from 'react-icons/fi';

export default function CartPage() {
  const { items, updateQty, removeItem, subtotal, clear } = useCart();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 min-h-screen bg-background">
      <h1 className="mb-8 text-3xl font-bold tracking-tight text-foreground">আপনার বাজার ({items.length})</h1>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-surface p-12 text-center shadow-sm">
          <div className="bg-primary/10 p-4 rounded-full mb-4">
            <FiShoppingBag className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-xl font-semibold text-foreground mb-2">আপনার বাজার খালি</h2>
          <p className="text-muted mb-6 max-w-sm">
            দেখা যাচ্ছে আপনি বাজারে এখনও কিছু যোগ করেননি।
          </p>
          <Link 
            href="/store" 
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-white shadow-md transition-all hover:bg-primary-hover hover:shadow-lg"
          >
            কেনাকিনা শুরু করুন <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-3">
          
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-4">
            <ul className="space-y-4">
              {items.map((item) => (
                <li 
                  key={item.id} 
                  className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 rounded-xl border border-border bg-surface p-4 sm:p-6 shadow-sm transition-all hover:shadow-md"
                >
                  {/* Product Image */}
                  <div className="relative h-24 w-24 flex-shrink-0 rounded-lg overflow-hidden bg-background">
                    <Image 
                      src={item.image} 
                      alt={item.name} 
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-semibold text-foreground truncate">
                      {item.name}
                    </h3>
                    <p className="text-sm text-muted mt-1">{formatCurrency(item.price)}</p>
                  </div>

                  {/* Actions */}
                  <div className="flex sm:flex-col items-center justify-between sm:justify-end gap-4 w-full sm:w-auto">
                    {/* Quantity Input */}
                    <div className="flex items-center border border-border rounded-lg bg-background">
                      <label htmlFor={`qty-${item.id}`} className="sr-only">পরিমাণ</label>
                      <input
                        id={`qty-${item.id}`}
                        type="number"
                        min={1}
                        max={99}
                        value={item.quantity}
                        onChange={(e) => updateQty(item.id, Math.max(1, Math.min(99, Number(e.target.value) || 1)))}
                        className="w-16 rounded-md bg-transparent py-1.5 text-center text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary"
                      />
                    </div>

                    {/* Remove Button */}
                    <button 
                      onClick={() => removeItem(item.id)} 
                      className="flex items-center gap-1 text-sm font-medium text-red-500 hover:text-red-600 transition-colors group"
                    >
                      <FiTrash2 className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      <span className="hidden sm:inline">বাদুন</span>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            
            <div className="mt-4">
               <button 
                  onClick={clear} 
                  className="text-sm text-muted hover:text-red-500 underline underline-offset-4 transition-colors"
                >
                  সমস্ত মুছে ফেলুন
                </button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-xl border border-border bg-surface p-6 shadow-sm">
              <h2 className="text-lg font-bold text-foreground mb-6">অর্ডার সারংক্ষপ</h2>              
              
              <div className="space-y-4 border-b border-border pb-6 mb-6">
                <div className="flex justify-between text-base">
                  <span className="text-muted">মোট দাম</span>
                  <span className="font-semibold text-foreground">{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-base">
                  <span className="text-muted">ডেলিভারি</span>
                  <span className="font-medium text-primary">বিনামূল</span>
                </div>
                <div className="flex justify-between text-base">
                  <span className="text-muted">ভ্যাট</span>
                  <span className="font-medium text-foreground">চেকআউটে হিসাব</span>
                </div>
              </div>

              <div className="flex justify-between text-lg font-bold text-foreground mb-6">
                <span>মোট সর্বমূল</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>

              <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3.5 font-semibold text-white shadow-md transition-all hover:bg-primary-hover hover:shadow-lg hover:-translate-y-0.5">
                চেকআউট করুন <FiArrowRight className="w-4 h-4" />
              </button>

              <div className="mt-4 flex justify-center">
                <Link href="/store" className="text-sm font-medium text-muted hover:text-primary transition-colors">
                  কেনাকিনা চালিয়ে যান
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}