'use client';

import { useCartStore } from '@/store/cartStore';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Trash2, Plus, Minus, ArrowLeft } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function CartPage() {
  const [mounted, setMounted] = useState(false);
  const items = useCartStore((state) => state.items);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const getTotalPrice = useCartStore((state) => state.getTotalPrice);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const totalPrice = getTotalPrice();
  const shipping = totalPrice > 5000 ? 0 : 199;

  return (
    <div className="min-h-screen bg-[#1d1e26] py-12 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-[#eb3223] hover:text-[#b82625] transition-colors mb-8 font-medium"
        >
          <ArrowLeft size={20} />
          Continue Shopping
        </Link>

        <h1 className="text-4xl font-serif font-bold text-[#eef2f3] mb-12 tracking-tight">
          Shopping Cart
        </h1>

        {items.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <p className="text-2xl text-[#4b4f52] mb-8">Your cart is empty</p>
            <Link
              href="/shop"
              className="inline-block px-8 py-3 bg-[#eb3223] hover:bg-[#b82625] text-white rounded-xl transition-all font-semibold text-lg shadow-lg shadow-[#eb3223]/20"
            >
              Start Shopping
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="bg-[#eef2f3] rounded-2xl border border-[#4b4f52]/10 overflow-hidden shadow-xl">
                {items.map((item, index) => (
                  <motion.div
                    key={item.productId}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="p-6 border-b border-[#4b4f52]/10 last:border-b-0 flex gap-6 bg-white"
                  >
                    {/* Image */}
                    <div className="relative w-28 h-28 bg-[#1d1e26]/5 rounded-xl overflow-hidden flex-shrink-0 shadow-sm">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 pt-1">
                      <Link
                        href={`/products/${item.productId}`}
                        className="text-xl font-semibold text-[#1d1e26] hover:text-[#eb3223] transition-colors"
                      >
                        {item.name}
                      </Link>
                      <p className="text-sm text-[#4b4f52] mt-1">{item.category}</p>
                      <p className="text-2xl font-bold text-[#1d1e26] mt-3">
                        Rs. {item.price.toLocaleString()}
                      </p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3 bg-[#1d1e26]/5 rounded-xl p-2 h-fit border border-[#4b4f52]/10">
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                        className="p-2 hover:bg-white hover:text-[#eb3223] rounded-lg transition-all active:scale-95"
                      >
                        <Minus size={18} />
                      </button>
                      <span className="w-10 text-center font-semibold text-[#1d1e26] text-lg">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        className="p-2 hover:bg-white hover:text-[#eb3223] rounded-lg transition-all active:scale-95"
                      >
                        <Plus size={18} />
                      </button>
                    </div>

                    {/* Remove */}
                    <button
                      onClick={() => removeFromCart(item.productId)}
                      className="text-[#b82625] hover:text-red-700 p-3 transition-colors hover:bg-[#b82625]/10 rounded-xl"
                    >
                      <Trash2 size={22} />
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-[#eef2f3] rounded-2xl border border-[#4b4f52]/10 p-8 shadow-xl text-[#1d1e26] h-fit sticky top-8"
              >
                <h2 className="text-3xl font-bold tracking-tight mb-8">Order Summary</h2>

                <div className="space-y-5 mb-8 text-lg">
                  <div className="flex justify-between text-[#4b4f52]">
                    <span>Subtotal</span>
                    <span className="font-medium">Rs. {totalPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-[#4b4f52]">
                    <span>Shipping</span>
                    <span className="font-medium">
                      {shipping === 0 ? 'FREE' : `Rs. ${shipping}`}
                    </span>
                  </div>

                  {shipping === 0 && (
                    <p className="text-sm text-[#eb3223] font-medium">
                      ✓ Free shipping on orders above Rs. 5000
                    </p>
                  )}

                  <div className="border-t border-[#4b4f52]/20 pt-6 flex justify-between text-2xl font-bold">
                    <span>Total</span>
                    <span>Rs. {(totalPrice + shipping).toLocaleString()}</span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  className="w-full block text-center py-4 bg-[#eb3223] hover:bg-[#b82625] text-white rounded-2xl font-semibold text-lg transition-all shadow-lg shadow-[#eb3223]/30 active:scale-[0.985]"
                >
                  Proceed to Checkout
                </Link>

                <Link
                  href="/shop"
                  className="w-full block text-center py-4 mt-4 border-2 border-[#eb3223] text-[#eb3223] hover:bg-[#eb3223] hover:text-white rounded-2xl font-semibold transition-all"
                >
                  Continue Shopping
                </Link>
              </motion.div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}