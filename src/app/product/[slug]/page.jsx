import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getProductBySlug, products, getRelatedProducts } from '@/lib/products';
import Rating from '@/components/Rating';
import { formatCurrency } from '@/lib/utils';
import AddToCartButton from '@/components/AddToCartButton';
import ProductCard from '@/components/ProductCard';
import { FiTruck, FiShield, FiChevronRight } from 'react-icons/fi';
import Link from 'next/link';

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return notFound();

  // Get related products (excluding current one)
  const relatedProducts = products
    .filter(p => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  // Helper for River Heritage Categories
  const getCategoryName = (cat) => {
    const map = {
      vegetables: 'নদীর শাক',
      fruits: 'পাহাড়ের ফল',
      bakery: 'নকশি পিঠা',
      dairy: 'গ্রামীণ দুগ্ধ',
      meat: 'নদীর মাছ',
      pantry: 'চাল ও শষ্য',
    };
    return map[cat] || cat;
  };

  // Generate default highlights if not provided
  const highlights = product.highlights || [
    '১০০% অর্গানিক',
    'গ্রামীণ খামার থেকে সরাসরি তাজা',
    'ভিটামিন ও খনিজ সমৃদ্ধ',
    'কোনো কৃত্রিম সংরক্ষক নেই'
  ];

  return (
    <div className="bg-background min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-surface border-b border-border py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="flex" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-2 text-sm">
              <li>
                <div className="flex items-center">
                  <Link href="/" className="text-muted hover:text-primary transition-colors">
                    বাড়ি
                  </Link>
                </div>
              </li>
              <li>
                <div className="flex items-center">
                  <FiChevronRight className="h-4 w-4 text-muted" aria-hidden="true" />
                  <Link 
                    href={`/store?category=${product.category}`}
                    className="ml-2 text-muted hover:text-primary transition-colors"
                  >
                    {getCategoryName(product.category)}
                  </Link>
                </div>
              </li>
              <li>
                <div className="flex items-center">
                  <FiChevronRight className="h-4 w-4 text-muted" aria-hidden="true" />
                  <span className="ml-2 text-foreground font-medium" aria-current="page">
                    {product.name}
                  </span>
                </div>
              </li>
            </ol>
          </nav>
        </div>
      </div>

      {/* Product Section */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="overflow-hidden rounded-2xl bg-surface border border-border shadow-sm">
              <Image
                src={product.image}
                alt={product.name}
                width={800}
                height={800}
                className="h-full w-full object-cover object-center"
                priority
              />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square overflow-hidden rounded-lg bg-surface border border-border cursor-pointer hover:border-primary transition-colors">
                  <Image
                    src={product.image}
                    alt={`${product.name} - ${i}`}
                    width={200}
                    height={200}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="mt-10 px-4 sm:mt-16 sm:px-0 lg:mt-0">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">{product.name}</h1>

            <div className="mt-4 flex items-center">
              <Rating value={product.rating} />
              <span className="ml-2 text-sm text-muted">
                ({product.reviewCount || 'নেই'} রিভিউ)
              </span>
              {product.inStock ? (
                <span className="ml-4 text-sm font-medium text-primary">মজুদ আছে</span>
              ) : (
                <span className="ml-4 text-sm font-medium text-red-500">শেষ হয়ে গেছে</span>
              )}
            </div>

            <p className="mt-4 text-3xl font-bold text-primary">
              {formatCurrency(product.price)}
              {product.originalPrice && (
                <span className="ml-2 text-base font-normal text-muted line-through">
                  {formatCurrency(product.originalPrice)}
                </span>
              )}
            </p>

            <p className="mt-6 text-base text-foreground leading-relaxed">{product.description}</p>

            <div className="mt-6 border-t border-border pt-6">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-foreground">বিশেষতা</h2>
              <ul className="mt-4 space-y-3 text-sm">
                {highlights.map((highlight, i) => (
                  <li key={i} className="flex items-start text-muted">
                    <span className="text-primary mr-2">✓</span>
                    <span className="text-foreground">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-border pt-8">
              <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
                <div className="flex items-center border border-border rounded-lg bg-surface">
                  <span className="px-4 text-sm font-medium text-foreground">পরিমাণ:</span>
                  <select
                    className="py-2.5 pl-2 pr-8 text-sm bg-transparent text-foreground focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
                    defaultValue={1}
                  >
                    {[1, 2, 3, 4, 5].map((num) => (
                      <option key={num} value={num}>
                        {num}
                      </option>
                    ))}
                  </select>
                </div>
                <AddToCartButton product={product} className="w-full sm:flex-1" />
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-border pt-8">
              <div className="flex items-center p-4 bg-surface rounded-lg border border-border">
                <FiTruck className="h-6 w-6 text-primary" />
                <div className="ml-3">
                  <p className="text-sm font-semibold text-foreground">ফ্রি ডেলিভারি</p>
                  <p className="text-xs text-muted">৫০ ডলারের উপরে</p>
                </div>
              </div>
              <div className="flex items-center p-4 bg-surface rounded-lg border border-border">
                <FiShield className="h-6 w-6 text-primary" />
                <div className="ml-3">
                  <p className="text-sm font-semibold text-foreground">১ বছর গ্যারান্টি</p>
                  <p className="text-xs text-muted">গুণমান নিশ্চিত</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details */}
        <div className="mt-16 border-t border-border pt-10">
          <h2 className="text-2xl font-bold text-foreground">পণ্যর বিবরণ</h2>
          <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-foreground mb-4">বিবরণ</h3>
              <div className="space-y-4 text-muted">
                <p className="text-foreground">
                  {product.longDescription || product.description}
                </p>
                <p>
                  আমাদের {product.name} সেরা উৎকৃষ্ট অর্গানিক খামার থেকে সাবধানে নেওয়া হয়, যাতে আপনি সবথেয় তাজা এবং সুস্বাদু খাবারের নিশ্চিতি পান। স্বাস্থ্যকর স্নাকস্ন বা আপনার প্রিয়জী রেসিপির জন্য উপযোগী।
                </p>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-foreground mb-4">পুষ্টিগত তথ্য</h3>
              <div className="bg-surface rounded-xl border border-border overflow-hidden">
                <table className="min-w-full text-sm">
                  <tbody className="divide-y divide-border">
                    {[
                      { name: 'পরিবেশ পরিমাণ', value: '১০০গ্রাম' },
                      { name: 'ক্যালরি', value: product.nutrition?.calories || '৫২' },
                      { name: 'মোট চর্বি', value: product.nutrition?.fat || '০.২গ্রাম' },
                      { name: 'কোলেস্টেরল', value: product.nutrition?.cholesterol || '০মিগ্রাম' },
                      { name: 'সোডিয়াম', value: product.nutrition?.sodium || '১মিগ্রাম' },
                      { name: 'মোট শর্করা', value: product.nutrition?.carbs || '১৪গ্রাম' },
                      { name: 'খাদ্য আঁশ', value: product.nutrition?.fiber || '২.৪গ্রাম' },
                      { name: 'চিনি', value: product.nutrition?.sugars || '১০গ্রাম' },
                      { name: 'প্রোটিন', value: product.nutrition?.protein || '০.৩গ্রাম' }
                    ].map((row, i) => (
                      <tr key={i} className="hover:bg-background/50 transition-colors">
                        <td className="py-3 px-4 font-medium text-foreground">{row.name}</td>
                        <td className="py-3 px-4 text-right text-muted">{row.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16 border-t border-border pt-10">
            <h2 className="text-2xl font-bold text-foreground">হয়তও পছন্দ করতে পারেন</h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}