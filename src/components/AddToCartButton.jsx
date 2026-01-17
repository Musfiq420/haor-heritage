'use client'

import { useState } from 'react';
import { useCart } from '@/contexts/CartContext';
import { FiShoppingBag } from 'react-icons/fi';

export default function AddToCartButton({ product }) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);

  return (
    <div className="flex items-center gap-4 w-full sm:w-auto">
      {/* Quantity Input */}
      <div className="relative">
        <label htmlFor="quantity" className="sr-only">Quantity</label>
        <input
          id="quantity"
          type="number"
          min={1}
          max={99}
          value={qty}
          onChange={(e) => setQty(Math.max(1, Math.min(99, Number(e.target.value) || 1)))}
          className="w-20 h-12 rounded-lg border border-border bg-surface text-foreground text-center font-semibold focus:ring-2 focus:ring-primary focus:border-transparent focus:outline-none transition-shadow"
        />
        {/* Hide default browser arrows for a cleaner look (optional CSS injection via style) */}
        <style jsx>{`
          input[type=number]::-webkit-inner-spin-button, 
          input[type=number]::-webkit-outer-spin-button { 
            -webkit-appearance: none; 
            margin: 0; 
          }
          input[type=number] {
            -moz-appearance: textfield;
          }
        `}</style>
      </div>

      {/* Add to Cart Button */}
      <button
        onClick={() => addItem(product, qty)}
        disabled={!product?.inStock}
        className={`
          flex-1 sm:flex-none h-12 px-6 rounded-lg 
          text-white font-semibold shadow-md 
          transition-all duration-200 
          flex items-center justify-center gap-2
          ${product?.inStock 
            ? 'bg-primary hover:bg-primary-hover hover:shadow-lg focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary' 
            : 'bg-gray-400 cursor-not-allowed opacity-60'
          }
        `}
      >
        <FiShoppingBag className="w-5 h-5" />
        {product?.inStock ? 'Add to Cart' : 'Out of Stock'}
      </button>
    </div>
  );
}