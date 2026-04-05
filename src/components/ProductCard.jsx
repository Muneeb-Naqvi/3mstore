'use client';

import { motion } from 'framer-motion';
import { ShoppingCart, Star } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useCartStore } from '@/store/cartStore';
import { useState } from 'react';

export function ProductCard({
  id,
  name,
  price,
  image,
  category,
  rating,
  reviews,
}) {
  const addToCart = useCartStore((state) => state.addToCart);
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = (e) => {
    e.preventDefault();
    setIsAdding(true);
    addToCart({
      productId: id,
      name,
      price,
      quantity: 1,
      image,
      category,
    });
    setTimeout(() => setIsAdding(false), 1000);
  };

  return (
    <Link href={`/products/${id}`}>
      <motion.div
        whileHover={{ y: -4 }}
        className="bg-[#eef2f3] dark:bg-[#1d1e26] rounded-2xl overflow-hidden border border-[#4b4f52]/20 dark:border-[#4b4f52]/40 hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-black/30 transition-all duration-300 cursor-pointer h-full flex flex-col group"
      >
        {/* Image Container */}
        <div className="relative w-full aspect-square bg-[#eef2f3] dark:bg-[#1d1e26] overflow-hidden">
          <Image
            src={image}
            alt={name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            priority={false}
          />
          {/* Subtle overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        {/* Content */}
        <div className="p-4 sm:p-5 flex-1 flex flex-col gap-3">
          <p className="text-xs font-semibold text-[#eb3223] dark:text-[#eb3223] uppercase tracking-[0.5px]">
            {category}
          </p>

          <h3 className="font-semibold text-base sm:text-lg text-[#1d1e26] dark:text-[#eef2f3] line-clamp-2 leading-tight">
            {name}
          </h3>

          {/* Rating */}
          {rating > 0 && (
            <div className="flex items-center gap-1.5">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={`${
                      i < Math.round(rating)
                        ? 'fill-[#eb3223] text-[#eb3223]'
                        : 'text-[#4b4f52]/30 dark:text-[#4b4f52]/40'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-[#4b4f52] dark:text-[#4b4f52]/70">
                ({reviews})
              </span>
            </div>
          )}

          {/* Price and Button */}
          <div className="mt-auto flex items-center justify-between gap-3 pt-2">
            <p className="text-xl font-bold text-[#1d1e26] dark:text-[#eef2f3]">
              Rs. {price.toLocaleString()}
            </p>

            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleAddToCart}
              disabled={isAdding}
              className="p-3 bg-[#eb3223] hover:bg-[#b82625] active:bg-[#b82625] text-white rounded-xl transition-all duration-200 disabled:opacity-60 shadow-sm hover:shadow-md flex items-center justify-center"
            >
              <ShoppingCart size={18} />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}