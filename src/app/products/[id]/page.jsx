'use client';

import { useState, useEffect, Suspense } from 'react';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { ShoppingCart, Star, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useCartStore } from '@/store/cartStore';

function ProductDetailContent() {
  const params = useParams();
  const id = params.id;
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const addToCart = useCartStore((state) => state.addToCart);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setIsLoading(true);
        const res = await fetch(`/api/products/${id}`);
        const data = await res.json();
        setProduct(data.product);
        setRelatedProducts(data.relatedProducts || []);
      } catch (error) {
        console.error('Failed to fetch product:', error);
      } finally {
        setIsLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  const handleAddToCart = async () => {
    if (!product) return;
    
    setIsAdding(true);
    try {
      addToCart({
        productId: product._id,
        name: product.name,
        price: product.price,
        quantity,
        image: product.images?.[0] || '/placeholder.jpg',
        category: product.category,
      });
      
      setTimeout(() => {
        setQuantity(1);
        setIsAdding(false);
      }, 1000);
    } catch (error) {
      console.error('Error adding to cart:', error);
      setIsAdding(false);
    }
  };

  if (isLoading || !product) {
    return (
      <div className="min-h-screen bg-[#eef2f3] py-12 flex items-center justify-center">
        <div className="text-lg text-[#4b4f52]">Loading product details...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#eef2f3] py-6 sm:py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <Link
          href="/shop"
          className="inline-flex items-center gap-1.5 sm:gap-2 text-[#eb3223] hover:text-[#b82625] transition-colors mb-4 sm:mb-6 md:mb-8 font-medium text-sm sm:text-base"
        >
          <ArrowLeft size={16} />
          Back to Shop
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative h-64 sm:h-80 md:h-96 lg:h-[500px] bg-white rounded-xl sm:rounded-2xl overflow-hidden mb-3 sm:mb-4 shadow-sm border border-[#e5e7eb]">
              {product.images?.[selectedImage] && (
                <Image
                  src={product.images[selectedImage]}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              )}
            </div>

            {/* Thumbnail Images */}
            {product.images && product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2 sm:gap-3">
                {product.images.map((image, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    onClick={() => setSelectedImage(index)}
                    className={`relative h-14 sm:h-16 md:h-20 bg-white rounded-lg sm:rounded-xl overflow-hidden border-2 transition-all ${
                      selectedImage === index 
                        ? 'border-[#eb3223] shadow-md' 
                        : 'border-transparent hover:border-[#e5e7eb]'
                    }`}
                  >
                    <Image
                      src={image}
                      alt={`${product.name} ${index}`}
                      fill
                      className="object-cover"
                    />
                  </motion.button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Details Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs sm:text-sm font-semibold text-[#eb3223] uppercase tracking-widest mb-1.5 sm:mb-2">
              {product.category}
            </p>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#1d1e26] mb-3 sm:mb-4 leading-tight">
              {product.name}
            </h1>

            {/* Rating */}
            {product.rating > 0 && (
              <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                <div className="flex gap-0.5 sm:gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={i < Math.round(product.rating) 
                        ? 'fill-[#eb3223] text-[#eb3223]' 
                        : 'text-[#e5e7eb]'
                      }
                    />
                  ))}
                </div>
                <span className="text-xs sm:text-sm text-[#4b4f52]">({product.reviews} reviews)</span>
              </div>
            )}

            {/* Price */}
            <div className="mb-4 sm:mb-6">
              <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1d1e26] mb-1.5 sm:mb-2">
                Rs. {product.price.toLocaleString()}
              </p>
              <p className={`text-xs sm:text-sm font-semibold ${product.stock > 0 ? 'text-[#eb3223]' : 'text-red-600'}`}>
                {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
              </p>
            </div>

            {/* Description */}
            <p className="text-[#4b4f52] text-sm sm:text-base md:text-lg mb-6 sm:mb-8 leading-relaxed">
              {product.description}
            </p>

            {/* Specifications */}
            {product.specifications && Object.keys(product.specifications).length > 0 && (
              <div className="mb-6 sm:mb-8">
                <h3 className="text-base sm:text-lg font-bold text-[#1d1e26] mb-3 sm:mb-4">Specifications</h3>
                <div className="bg-white rounded-xl sm:rounded-2xl border border-[#e5e7eb] p-4 sm:p-6 space-y-2 sm:space-y-3">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="flex justify-between text-xs sm:text-sm py-1.5 sm:py-2 border-b border-[#f1f1f1] last:border-none">
                      <span className="text-[#4b4f52]">{key}</span>
                      <span className="font-semibold text-[#1d1e26]">{String(value)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity and Add to Cart */}
            <div className="flex gap-3 sm:gap-4 mb-6 sm:mb-8">
              <div className="flex items-center gap-2 sm:gap-3 bg-white rounded-xl sm:rounded-2xl border border-[#e5e7eb] p-1.5 sm:p-2 shadow-sm">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={product.stock === 0}
                  className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center hover:bg-[#f8f9fa] rounded-lg sm:rounded-xl transition-colors disabled:opacity-50 text-[#1d1e26] font-semibold text-sm sm:text-base"
                >
                  −
                </button>
                <span className="w-8 sm:w-10 text-center font-semibold text-[#1d1e26] text-base sm:text-lg">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  disabled={product.stock === 0}
                  className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center hover:bg-[#f8f9fa] rounded-lg sm:rounded-xl transition-colors disabled:opacity-50 text-[#1d1e26] font-semibold text-sm sm:text-base"
                >
                  +
                </button>
              </div>

              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                disabled={isAdding || product.stock === 0}
                className="flex-1 flex items-center justify-center gap-2 sm:gap-3 px-4 sm:px-6 md:px-8 py-3 sm:py-4 bg-[#eb3223] hover:bg-[#b82625] text-white rounded-xl sm:rounded-2xl transition-all font-semibold text-sm sm:text-base md:text-lg disabled:opacity-70 shadow-lg shadow-[#eb3223]/30"
              >
                <ShoppingCart size={18} />
                {isAdding ? 'Adding...' : 'Add to Cart'}
              </motion.button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 bg-white rounded-xl sm:rounded-2xl border border-[#e5e7eb] p-4 sm:p-6 shadow-sm">
              <div className="text-center">
                <p className="text-xs sm:text-sm font-semibold text-[#1d1e26]">100% Original</p>
                <p className="text-[10px] sm:text-xs text-[#4b4f52]">Guaranteed authentic</p>
              </div>
              <div className="text-center">
                <p className="text-xs sm:text-sm font-semibold text-[#1d1e26]">Warranty</p>
                <p className="text-[10px] sm:text-xs text-[#4b4f52]">Manufacturer backed</p>
              </div>
              <div className="text-center">
                <p className="text-xs sm:text-sm font-semibold text-[#1d1e26]">Fast Delivery</p>
                <p className="text-[10px] sm:text-xs text-[#4b4f52]">3-5 business days</p>
              </div>
              <div className="text-center">
                <p className="text-xs sm:text-sm font-semibold text-[#1d1e26]">24/7 Support</p>
                <p className="text-[10px] sm:text-xs text-[#4b4f52]">Dedicated help</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-10 sm:mt-16 md:mt-20">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-[#1d1e26] mb-4 sm:mb-6 md:mb-8">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
              {relatedProducts.map((relProduct, index) => (
                <motion.div
                  key={relProduct._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="bg-white rounded-xl sm:rounded-2xl border border-[#e5e7eb] overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group"
                  onClick={() => (window.location.href = `/products/${relProduct._id}`)}
                >
                  <div className="relative h-40 sm:h-48 md:h-56 bg-[#f8f9fa] overflow-hidden">
                    {relProduct.images?.[0] && (
                      <Image
                        src={relProduct.images[0]}
                        alt={relProduct.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    )}
                  </div>
                  <div className="p-3 sm:p-4 md:p-5">
                    <h3 className="font-semibold text-[#1d1e26] line-clamp-2 mb-2 sm:mb-3 text-sm sm:text-base leading-tight">
                      {relProduct.name}
                    </h3>
                    <p className="text-lg sm:text-xl font-bold text-[#1d1e26]">
                      Rs. {relProduct.price.toLocaleString()}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export default function ProductPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#eef2f3] flex items-center justify-center">Loading...</div>}>
      <ProductDetailContent />
    </Suspense>
  );
}