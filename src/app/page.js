import Link from 'next/link';
import Image from 'next/image'; 
import { products, categories } from '@/lib/products';
import { sortProducts } from '@/lib/utils';
import { 
  FiArrowRight, 
  FiTruck, 
  FiShield, 
  FiRefreshCw, 
  FiShoppingBag, 
  FiCheckCircle, 
  FiStar 
} from 'react-icons/fi';

export default function Home() {
  const featuredProducts = sortProducts(products, 'rating-desc').slice(0, 4);
  const categoriesList = categories.filter(cat => cat !== 'all');

  // Strict River Heritage Categories
  const getCategoryName = (cat) => {
    const map = {
      vegetables: 'নদীর শাক', // River Greens (Replacing generic vegetables)
      fruits: 'পাহাড়ের ফল', // Hill Fruits
      bakery: 'নকশি পিঠা', // Pitha (User Requested)
      dairy: 'গ্রামীণ দুগ্ধ', // Village Dairy
      meat: 'নদীর মাছ', // River Fish (User Requested)
      pantry: 'চাল ও শষ্য', // Rice & Grains
    };
    return map[cat] || cat;
  };

  const getCategoryImage = (cat) => {
    const map = {
      vegetables: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80",
      fruits: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=800&q=80",
      bakery: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
      dairy: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=800&q=80",
      meat: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=800&q=80",
      pantry: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=800&q=80",
    };
    return map[cat] || "https://images.unsplash.com/photo-1542838132-92d533f92e0a?auto=format&fit=crop&w=800&q=80";
  };

  const features = [
    {
      icon: <FiCheckCircle className="h-6 w-6 text-primary" />,
      title: 'সুস্বাদু এবং তরতাজা',
      description: 'সরাসরি নদী ও হাওর থেকে সংগ্রহ করা'
    },
    {
      icon: <FiShield className="h-6 w-6 text-primary" />,
      title: 'কোনো কেমিক্যাল নেই',
      description: 'প্রাকৃতিক ও খাঁট হাওরের পণ্য'
    },
    {
      icon: <FiTruck className="h-6 w-6 text-primary" />,
      title: 'রেডি টু কুক নেওয়ার সুযোগ আছে',
      description: 'গ্রাহকের পছন্দ মতো পরিষ্কার করে দেওয়া হয়'
    }
  ];

  return (
    <div className="bg-background text-foreground font-sans antialiased">
      {/* Hero Section - Strict River & Pitha Theme */}
      <div className="relative overflow-hidden bg-background pb-12 pt-16 lg:pt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            {/* Hero Content */}
            <div className="mb-12 lg:mb-0">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary-light px-4 py-1.5 text-sm font-semibold text-primary mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                #হাওরহেরিটেজ
              </div>
              {/* FIXED: Headline strictly matches user request: River Fish & Pitha */}
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-6xl">
                নদীর মাছ ও <br />
                <span className="text-primary">নকশি পিঠা</span>
              </h1>
              <p className="mt-4 text-lg text-muted md:mt-5 md:text-xl lg:mx-0 leading-relaxed">
                #নদীরমাছ ও #নকশিপিঠা। হাওর থেকে সংগ্রহ করুন আমাদের স্বাদু দেওয়া পণ্য।
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link 
                  href="/store" 
                  className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-3.5 text-base font-semibold text-white shadow-lg transition-all duration-200 hover:bg-primary-hover hover:shadow-xl hover:-translate-y-0.5"
                >
                  এখনই অর্ডার করুন <FiArrowRight className="ml-2" />
                </Link>
                <Link 
                  href="#featured" 
                  className="inline-flex items-center justify-center rounded-lg border border-border bg-surface px-8 py-3.5 text-base font-semibold text-foreground shadow-sm transition-all duration-200 hover:bg-background hover:border-border"
                >
                  বিশেষ সংগ্রহ
                </Link>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative lg:h-[600px] w-full">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-light to-transparent rounded-3xl transform rotate-2 scale-95 opacity-50"></div>
              <div className="mt-20 relative overflow-hidden rounded-3xl shadow-2xl border border-border/20">
                <img
                  src="https://i.ibb.co.com/ZRSCFptc/ashif-ahmmed-himel-t-Ocr-DEPCa-OQ-unsplash.jpg"
                  alt="নদীর মাছ ও নকশি পিঠা"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-surface p-4 rounded-xl shadow-xl flex items-center gap-3 animate-bounce" style={{ animationDuration: '3s' }}>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-light text-primary">
                  <FiCheckCircle className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">নদী থেকে তাজা</p>
                  <p className="text-xs text-muted">গুণমান নিশ্চিত</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave Divider */}
      <div className="relative bg-surface h-16 w-full overflow-hidden leading-[0] transform translate-y-[-1px]">
        <svg 
          className="relative block w-[calc(100%+1.3px)] h-[60px]" 
          data-name="Layer 1" 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none"
        >
          <path 
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" 
            style={{ fill: 'var(--color-background)' }}
          ></path>
        </svg>
      </div>

      {/* Features Section */}
      <div className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-base font-semibold tracking-wide uppercase text-primary">কেন আমাদের বেছে নেবেন</h2>
            <p className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              বাঙালি হাওরের আসল স্বাদ
            </p>
            <p className="mt-4 text-xl text-muted">
              খামির সরাসরি জেলে থেকে নদীর সেরা মাছ ও ফসল আপনার কাছে পৌঁছে দিতে প্রতিশ্রুতি।
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary-light text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold">{feature.title}</h3>
                <p className="mt-3 text-base text-muted leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Categories Section */}
      <div className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              বিভাগ অনুযায়ী দেখুন
            </h2>
            <p className="mt-4 max-w-2xl text-xl text-muted mx-auto">
              নদীর ও হাওর থেকে সংগ্রহ করুন
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
            {categoriesList.map((category) => (
              <Link
                key={category}
                href={`/store?category=${category}`}
                className="group relative flex aspect-[4/5] items-end overflow-hidden rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <Image
                  src={getCategoryImage(category)}
                  alt={getCategoryName(category)}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />
                
                <div className="relative z-10 p-6 w-full">
                  <h3 className="text-xl font-bold text-white flex items-center justify-between">
                    {getCategoryName(category)}
                    <FiArrowRight className="opacity-0 transform translate-x-[-10px] transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                  </h3>
                  <span className="mt-2 inline-block text-sm font-medium text-primary-light">
                    কালেকশন দেখুন
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Products */}
      <div id="featured" className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl font-bold">বিশেষ আইটেম</h2>
              <p className="text-muted mt-1">#নদীরমাছ ও #নকশিপিঠা</p>
            </div>
            <Link href="/store" className="inline-flex items-center text-primary font-semibold hover:text-primary-hover transition-colors">
              সব পণ্য দেখুন <FiArrowRight className="ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <div key={product.id} className="group">
                <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-background mb-4 shadow-sm">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  
                  {/* Quick Add Button Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 transform translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    <button className="flex w-full items-center justify-center rounded-lg bg-surface px-4 py-3 text-sm font-bold text-foreground shadow-lg hover:bg-primary hover:text-white transition-colors">
                      <FiShoppingBag className="mr-2" /> কার্টে যোগ করুন
                    </button>
                  </div>

                  {/* Badge */}
                  {product.rating >= 4.8 && (
                    <div className="absolute top-4 left-4 rounded-full bg-surface/90 px-3 py-1 text-xs font-bold text-primary shadow-sm backdrop-blur-sm border border-border">
                      সেরা মাছ
                    </div>
                  )}
                </div>

                <div className="px-1">
                  <p className="text-sm font-medium text-primary mb-1 capitalize">{getCategoryName(product.category)}</p>
                  <h3 className="text-lg font-bold truncate">
                    <Link href={`/product/${product.id}`}>{product.name}</Link>
                  </h3>
                  <div className="mt-2 flex items-center justify-between">
                    <p className="text-lg font-bold">${product.price.toFixed(2)}</p>
                    <div className="flex items-center text-accent text-sm">
                      <FiStar className="fill-current w-4 h-4" />
                      <span className="ml-1 text-muted font-medium">{product.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section - Gradient */}
      <div className="relative bg-gradient-to-br from-primary to-primary-hover py-20 sm:py-24">
        <div className="relative max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            <span className="block">বাজারের ভিড় এড়িয়ে</span>
            <span className="block text-primary-light">সুস্থ জীবন শুরু করতে প্রস্তুত?</span>
          </h2>
          <p className="mt-4 text-lg text-primary-light leading-relaxed max-w-2xl mx-auto">
            #নদীরমাছ ও #নকশিপিঠা। আজই শুরু করুন আপনার স্বাস্থ্যকর যাত্রা।
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <Link
              href="/store"
              className="inline-flex items-center justify-center rounded-lg bg-surface px-8 py-4 text-base font-bold text-primary shadow-lg hover:bg-background hover:shadow-xl transition-all duration-200 transform hover:-translate-y-1"
            >
              এখনই কিনুন
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-lg border border-primary-light/50 px-8 py-4 text-base font-bold text-white hover:bg-primary-light/20 transition-all duration-200"
            >
              আরও জানুন
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}