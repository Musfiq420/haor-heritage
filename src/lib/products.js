export const products = [
  {
    id: 'p1',
    slug: 'organic-fuji-apple',
    name: 'Organic Fuji Apple',
    description: 'Crisp, sweet organic apples sourced from local farms.',
    category: 'fruits',
    price: 1.49,
    rating: 4.7,
    organic: true,
    inStock: true,
    image: 'https://picsum.photos/seed/apple/800/600',
    tags: ['fresh', 'snack', 'fiber']
  },
  {
    id: 'p2',
    slug: 'cavendish-banana',
    name: 'Cavendish Banana',
    description: 'Naturally sweet bananas, perfect for smoothies and snacks.',
    category: 'fruits',
    price: 0.39,
    rating: 4.6,
    organic: true,
    inStock: true,
    image: 'https://picsum.photos/seed/banana/800/600',
    tags: ['potassium', 'energy']
  },
  {
    id: 'p3',
    slug: 'baby-spinach',
    name: 'Baby Spinach',
    description: 'Tender organic spinach leaves, great for salads and sautés.',
    category: 'vegetables',
    price: 3.99,
    rating: 4.5,
    organic: true,
    inStock: true,
    image: 'https://picsum.photos/seed/spinach/800/600',
    tags: ['iron', 'greens']
  },
  {
    id: 'p4',
    slug: 'heirloom-carrot',
    name: 'Heirloom Carrot',
    description: 'Colorful, crunchy carrots with rich flavor.',
    category: 'vegetables',
    price: 2.49,
    rating: 4.3,
    organic: true,
    inStock: true,
    image: 'https://picsum.photos/seed/carrot/800/600',
    tags: ['beta-carotene']
  },
  {
    id: 'p5',
    slug: 'hass-avocado',
    name: 'Hass Avocado',
    description: 'Creamy avocados ideal for toast, salads, and guacamole.',
    category: 'fruits',
    price: 1.99,
    rating: 4.8,
    organic: true,
    inStock: false,
    image: 'https://picsum.photos/seed/avocado/800/600',
    tags: ['healthy-fat']
  },
  {
    id: 'p6',
    slug: 'broccoli-crowns',
    name: 'Broccoli Crowns',
    description: 'Fresh broccoli with sturdy florets and crisp stems.',
    category: 'vegetables',
    price: 2.99,
    rating: 4.2,
    organic: true,
    inStock: true,
    image: 'https://picsum.photos/seed/broccoli/800/600',
    tags: ['fiber', 'vitamin-c']
  },
  {
    id: 'p7',
    slug: 'free-range-eggs',
    name: 'Free-Range Eggs (12ct)',
    description: 'Large brown eggs from pasture-raised hens.',
    category: 'dairy',
    price: 4.99,
    rating: 4.6,
    organic: true,
    inStock: true,
    image: 'https://picsum.photos/seed/eggs/800/600',
    tags: ['protein']
  },
  {
    id: 'p8',
    slug: 'unsweetened-almond-milk',
    name: 'Unsweetened Almond Milk',
    description: 'Plant-based milk alternative with a smooth, nutty taste.',
    category: 'dairy',
    price: 3.49,
    rating: 4.1,
    organic: false,
    inStock: true,
    image: 'https://picsum.photos/seed/almondmilk/800/600',
    tags: ['vegan']
  },
  {
    id: 'p9',
    slug: 'sourdough-bread',
    name: 'Sourdough Bread',
    description: 'Crusty artisan loaf with tangy flavor.',
    category: 'bakery',
    price: 5.49,
    rating: 4.9,
    organic: false,
    inStock: true,
    image: 'https://picsum.photos/seed/bread/800/600',
    tags: ['artisan']
  },
  {
    id: 'p10',
    slug: 'tricolor-quinoa',
    name: 'Tricolor Quinoa',
    description: 'Protein-rich blend of white, red, and black quinoa.',
    category: 'pantry',
    price: 6.99,
    rating: 4.4,
    organic: true,
    inStock: true,
    image: 'https://picsum.photos/seed/quinoa/800/600',
    tags: ['gluten-free']
  },
  {
    id: 'p11',
    slug: 'organic-strawberries',
    name: 'Organic Strawberries',
    description: 'Juicy, sweet strawberries picked at peak ripeness.',
    category: 'fruits',
    price: 4.29,
    rating: 4.5,
    organic: true,
    inStock: true,
    image: 'https://picsum.photos/seed/strawberries/800/600',
    tags: ['dessert']
  }
];

export const categories = ['all', ...Array.from(new Set(products.map((p) => p.category)))];

export function getProductBySlug(slug) {
  return products.find(p => p.slug === slug);
}

export function getRelatedProducts(currentProductId, { limit = 4 } = {}) {
  // Get the current product
  const currentProduct = products.find(p => p.id === currentProductId);
  if (!currentProduct) return [];

  // Find products in the same category, excluding the current product
  return products
    .filter(product => {
      return (
        product.id !== currentProduct.id && // Not the same product
        (
          product.category === currentProduct.category || // Same category
          (product.tags && currentProduct.tags && 
           product.tags.some(tag => currentProduct.tags.includes(tag))) // Or has matching tags
        )
      );
    })
    .sort((a, b) => {
      // Sort by number of matching tags (if tags exist)
      if (a.tags && b.tags && currentProduct.tags) {
        const aTagMatches = a.tags.filter(tag => currentProduct.tags.includes(tag)).length;
        const bTagMatches = b.tags.filter(tag => currentProduct.tags.includes(tag)).length;
        if (aTagMatches !== bTagMatches) {
          return bTagMatches - aTagMatches;
        }
      }
      
      // Then by rating (higher first)
      return (b.rating || 0) - (a.rating || 0);
    })
    .slice(0, limit); // Limit the number of results
}
