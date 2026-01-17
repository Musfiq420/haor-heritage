'use client'

import Image from 'next/image';
import Link from 'next/link';
import Rating from '@/components/Rating';
import { formatCurrency } from '@/lib/utils';
import { useCart } from '@/contexts/CartContext';

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  return (
    <div className="group rounded-lg border border-border bg-surface p-3 shadow-sm transition hover:shadow-md">
      <Link href={`/product/${product.slug}`} className="block overflow-hidden rounded">
        <Image
          src={product.image}
          alt={product.name}
          width={400}
          height={300}
          className="h-48 w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </Link>
      <div className="mt-3 space-y-1">
        <Link href={`/product/${product.slug}`} className="line-clamp-1 font-medium text-foreground">
          {product.name}
        </Link>
        <Rating value={product.rating || 0} />
        <div className="flex items-center justify-between">
          <div className="text-lg font-semibold text-primary">{formatCurrency(product.price)}</div>
          <button
            onClick={() => addItem(product, 1)}
            className="rounded bg-primary px-3 py-1.5 text-sm font-medium text-white hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            disabled={!product.inStock}
          >
            {product.inStock ? 'Add to cart' : 'Out of stock'}
          </button>
        </div>
      </div>
    </div>
  );
}