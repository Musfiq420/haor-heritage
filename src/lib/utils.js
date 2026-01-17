export function formatCurrency(value, locale = 'en-US', currency = 'USD') {
  try {
    return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(value);
  } catch {
    return `$${Number(value || 0).toFixed(2)}`;
  }
}

export function filterProducts(products, filters) {
  const { query = '', category = 'all', minPrice = 0, maxPrice = Infinity, organic = false, inStock = false } = filters || {};
  const q = query.trim().toLowerCase();
  return products.filter((p) => {
    if (q) {
      const hay = `${p.name} ${p.description} ${p.category} ${(p.tags || []).join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (category && category !== 'all' && p.category !== category) return false;
    if (typeof minPrice === 'number' && p.price < minPrice) return false;
    if (typeof maxPrice === 'number' && p.price > maxPrice) return false;
    if (organic && !p.organic) return false;
    if (inStock && !p.inStock) return false;
    return true;
  });
}

export function sortProducts(products, sort = 'featured') {
  const arr = [...products];
  switch (sort) {
    case 'price-asc':
      return arr.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return arr.sort((a, b) => b.price - a.price);
    case 'rating-desc':
      return arr.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    case 'name-asc':
      return arr.sort((a, b) => a.name.localeCompare(b.name));
    default:
      return arr; // featured: keep source order
  }
}
