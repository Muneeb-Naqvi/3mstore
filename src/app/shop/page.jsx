'use client';
import { useState, useEffect, Suspense, useRef, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import { ProductCard } from '@/components/ProductCard';
import { Search, ChevronDown, X } from 'lucide-react';

// Cache for storing fetched products
const productCache = new Map();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

function ShopContent() {
  const searchParams = useSearchParams();
  
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [page, setPage] = useState(1);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const abortControllerRef = useRef(null);

  const categories = [
    { value: 'all', label: 'All Products' },
    { value: 'smartwatches', label: 'Smart Watches' },
    { value: 'earbuds', label: 'Earbuds' },
    { value: 'powerbanks', label: 'Power Banks' },
    { value: 'headphones', label: 'Headphones' },
    { value: 'datacables', label: 'Data Cables' },
    { value: 'adapters', label: 'Adapters' },
    { value: 'handfree', label: 'Handsfree' },
  ];

  // Generate cache key
  const getCacheKey = useCallback(() => {
    return `${searchTerm}-${selectedCategory}-${priceRange[0]}-${priceRange[1]}-${page}`;
  }, [searchTerm, selectedCategory, priceRange, page]);

  // Check if cache is valid
  const isCacheValid = useCallback((cacheEntry) => {
    return cacheEntry && Date.now() - cacheEntry.timestamp < CACHE_DURATION;
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      const cacheKey = getCacheKey();
      
      // Check cache first
      const cachedData = productCache.get(cacheKey);
      if (isCacheValid(cachedData)) {
        setProducts(cachedData.products);
        setIsLoading(false);
        return;
      }

      // Cancel previous request if still pending
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      
      abortControllerRef.current = new AbortController();
      setIsLoading(true);
      
      try {
        const params = new URLSearchParams();
        if (searchTerm) params.append('search', searchTerm);
        if (selectedCategory !== 'all') params.append('category', selectedCategory);
        params.append('minPrice', priceRange[0].toString());
        params.append('maxPrice', priceRange[1].toString());
        params.append('page', page.toString());
        params.append('limit', '12');

        const res = await fetch(`/api/products?${params.toString()}`, {
          signal: abortControllerRef.current.signal,
          cache: 'no-store',
          next: { revalidate: 0 }
        });
        
        if (!res.ok) throw new Error('Failed to fetch');
        
        const data = await res.json();
        const fetchedProducts = data.products || [];
        
        // Cache the result
        productCache.set(cacheKey, {
          products: fetchedProducts,
          timestamp: Date.now()
        });
        
        setProducts(fetchedProducts);
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error('Failed to fetch products:', error);
        }
      } finally {
        setIsLoading(false);
      }
    };

    // Reduced debounce from 500ms to 150ms for faster response
    const debounceTimer = setTimeout(fetchProducts, 150);
    return () => {
      clearTimeout(debounceTimer);
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [searchTerm, selectedCategory, priceRange, page, getCacheKey, isCacheValid]);

  const handleReset = () => {
    setSearchTerm('');
    setSelectedCategory('all');
    setPriceRange([0, 100000]);
    setPage(1);
    setShowMobileFilters(false);
  };

  return (
    <div className="min-h-screen bg-[#eef2f3] dark:bg-[#1d1e26] py-6 sm:py-12">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
        <h1 className="text-2xl sm:text-4xl font-serif font-bold text-[#1d1e26] dark:text-[#eef2f3] mb-6 sm:mb-12">
          Shop
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 sm:gap-8">
          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="lg:hidden px-4 py-2.5 mb-4 bg-[#eb3223] hover:bg-[#b82625] text-white rounded-xl font-medium transition-all duration-200 shadow-sm"
          >
            {showMobileFilters ? 'Hide Filters' : 'Show Filters'}
          </button>

          {/* Filters Sidebar */}
          <div className={`${showMobileFilters ? 'block' : 'hidden'} lg:block lg:col-span-1`}>
            <div className="bg-white dark:bg-[#1d1e26] rounded-2xl border border-[#4b4f52]/20 dark:border-[#4b4f52]/40 p-5 sm:p-7 sticky top-20 shadow-sm">
              {/* Search */}
              <div className="mb-7">
                <label className="text-xs font-semibold tracking-widest text-[#1d1e26] dark:text-[#eef2f3] block mb-2">
                  SEARCH
                </label>
                <div className="relative">
                  <Search size={18} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#4b4f52]" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                      setPage(1);
                    }}
                    className="w-full pl-11 pr-4 py-3 text-sm border border-[#4b4f52]/30 dark:border-[#4b4f52]/50 bg-white dark:bg-[#1d1e26] rounded-xl focus:outline-none focus:border-[#eb3223] focus:ring-1 focus:ring-[#eb3223] transition-all duration-200"
                  />
                </div>
              </div>

              {/* Category Filter */}
              <div className="mb-7">
                <label className="text-xs font-semibold tracking-widest text-[#1d1e26] dark:text-[#eef2f3] block mb-2">
                  CATEGORY
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => {
                    setSelectedCategory(e.target.value);
                    setPage(1);
                  }}
                  className="w-full px-4 py-3 text-sm border border-[#4b4f52]/30 dark:border-[#4b4f52]/50 bg-white dark:bg-[#1d1e26] rounded-xl focus:outline-none focus:border-[#eb3223] focus:ring-1 focus:ring-[#eb3223] text-[#1d1e26] dark:text-[#eef2f3] transition-all duration-200"
                >
                  {categories.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Range Filter */}
              <div className="mb-8">
                <label className="text-xs font-semibold tracking-widest text-[#1d1e26] dark:text-[#eef2f3] block mb-3">
                  PRICE RANGE
                </label>
                <div className="space-y-5">
                  <div>
                    <div className="flex justify-between text-xs text-[#4b4f52] dark:text-[#4b4f52] mb-1.5">
                      <span>Min</span>
                      <span className="font-medium">Rs. {priceRange[0].toLocaleString()}</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100000"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                      className="w-full accent-[#eb3223]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs text-[#4b4f52] dark:text-[#4b4f52] mb-1.5">
                      <span>Max</span>
                      <span className="font-medium">Rs. {priceRange[1].toLocaleString()}</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100000"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                      className="w-full accent-[#eb3223]"
                    />
                  </div>
                </div>
              </div>

              {/* Reset Button */}
              <button
                onClick={handleReset}
                className="w-full py-3 text-sm font-medium border border-[#4b4f52]/30 dark:border-[#4b4f52]/50 hover:bg-[#4b4f52]/10 dark:hover:bg-[#4b4f52]/20 rounded-xl transition-all duration-200 text-[#1d1e26] dark:text-[#eef2f3]"
              >
                Reset All Filters
              </button>
            </div>
          </div>

          {/* Products Grid Section */}
          <div className="lg:col-span-3">
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className="bg-white dark:bg-[#1d1e26] rounded-2xl h-80 animate-pulse border border-[#4b4f52]/20 dark:border-[#4b4f52]/40"
                  />
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-lg text-[#4b4f52] dark:text-[#4b4f52]">
                  No products found. Try adjusting your filters.
                </p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                  {products.map((product) => (
                    <ProductCard
                      key={product._id}
                      id={product._id}
                      name={product.name}
                      price={product.price}
                      image={product.images?.[0] || '/placeholder.jpg'}
                      category={product.category}
                      rating={product.rating || 0}
                      reviews={product.reviews || 0}
                    />
                  ))}
                </div>

                {/* Pagination */}
                <div className="flex justify-center items-center gap-3 mt-12">
                  <button
                    onClick={() => setPage(Math.max(1, page - 1))}
                    disabled={page === 1}
                    className="px-6 py-2.5 text-sm border border-[#4b4f52]/30 dark:border-[#4b4f52]/50 rounded-xl hover:bg-white dark:hover:bg-[#1d1e26] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                  >
                    Previous
                  </button>

                  <span className="px-6 py-2.5 text-sm font-semibold text-[#1d1e26] dark:text-[#eef2f3]">
                    Page {page}
                  </span>

                  <button
                    onClick={() => setPage(page + 1)}
                    disabled={products.length < 12}
                    className="px-6 py-2.5 text-sm border border-[#4b4f52]/30 dark:border-[#4b4f52]/50 rounded-xl hover:bg-white dark:hover:bg-[#1d1e26] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                  >
                    Next
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="text-center py-20 text-[#1d1e26] dark:text-[#eef2f3]">Loading shop...</div>}>
      <ShopContent />
    </Suspense>
  );
}
