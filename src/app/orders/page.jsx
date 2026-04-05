'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Package, Calendar, DollarSign, Loader } from 'lucide-react';

export default function OrdersPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login');
    }
  }, [status, router]);

  useEffect(() => {
    if (status === 'authenticated') {
      fetchOrders();
    }
  }, [status]);

  const fetchOrders = async () => {
    try {
      const res = await fetch('/api/orders');
      const data = await res.json();
      setOrders(data.orders || []);
    } catch (error) {
      console.error('[v0] Failed to fetch orders:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (status === 'loading' || isLoading) {
    return (
      <div className="min-h-screen bg-[#eef2f3] flex items-center justify-center">
        <div className="text-center">
          <Loader size={40} className="animate-spin text-[#eb3223] mx-auto mb-4" />
          <p className="text-[#4b4f52]">Loading your orders...</p>
        </div>
      </div>
    );
  }

  if (status === 'unauthenticated') {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#eef2f3] py-6 sm:py-8 md:py-12">
      <div className="max-w-6xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#1d1e26] mb-6 sm:mb-8 md:mb-12">
          My Orders
        </h1>

        {orders.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12 sm:py-16 md:py-20 bg-white rounded-xl sm:rounded-2xl border border-[#4b4f52]/10 shadow-sm"
          >
            <Package size={36} className="mx-auto text-[#4b4f52] mb-3 sm:mb-4" />
            <p className="text-lg sm:text-xl text-[#4b4f52] mb-3 sm:mb-4">No orders yet</p>
            <a
              href="/shop"
              className="inline-block px-6 sm:px-8 py-2.5 sm:py-3.5 bg-[#eb3223] hover:bg-[#b82625] text-white rounded-lg sm:rounded-xl font-medium text-sm sm:text-base transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Start Shopping
            </a>
          </motion.div>
        ) : (
          <div className="space-y-4 sm:space-y-6 md:space-y-8">
            {orders.map((order, index) => (
              <motion.div
                key={order._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-xl sm:rounded-2xl border border-[#4b4f52]/10 shadow-sm overflow-hidden"
              >
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 p-4 sm:p-6 md:p-8">
                  <div>
                    <p className="text-xs sm:text-sm text-[#4b4f52] mb-0.5 sm:mb-1">Order ID</p>
                    <p className="font-mono font-bold text-[#1d1e26] tracking-tight text-xs sm:text-sm">
                      {order.orderNumber}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm text-[#4b4f52] mb-0.5 sm:mb-1 flex items-center gap-1">
                      <Calendar size={12} /> Date
                    </p>
                    <p className="font-semibold text-[#1d1e26] text-xs sm:text-sm">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm text-[#4b4f52] mb-0.5 sm:mb-1 flex items-center gap-1">
                      <DollarSign size={12} /> Total
                    </p>
                    <p className="font-bold text-[#1d1e26] text-xs sm:text-sm">
                      Rs. {order.totalAmount.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm text-[#4b4f52] mb-0.5 sm:mb-1">Status</p>
                    <div className="flex gap-1.5 sm:gap-2 flex-wrap">
                      <span
                        className={`text-[10px] sm:text-xs font-semibold px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 rounded-full ${
                          order.orderStatus === 'delivered'
                            ? 'bg-green-100 text-green-700'
                            : order.orderStatus === 'shipped'
                            ? 'bg-blue-100 text-blue-700'
                            : order.orderStatus === 'processing'
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {order.orderStatus.charAt(0).toUpperCase() + order.orderStatus.slice(1)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Items */}
                <div className="border-t border-[#4b4f52]/10 px-4 sm:px-6 md:px-8 py-4 sm:py-6">
                  <h3 className="font-semibold text-[#1d1e26] mb-3 sm:mb-4 text-sm sm:text-base">Order Items</h3>
                  <div className="space-y-3 sm:space-y-4">
                    {order.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex justify-between text-xs sm:text-sm">
                        <div>
                          <p className="text-[#1d1e26] font-medium">{item.name}</p>
                          <p className="text-[#4b4f52] text-[10px] sm:text-xs">Quantity: {item.quantity}</p>
                        </div>
                        <p className="font-semibold text-[#1d1e26]">
                          Rs. {(item.price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tracking */}
                {order.trackingNumber && (
                  <div className="border-t border-[#4b4f52]/10 px-4 sm:px-6 md:px-8 py-4 sm:py-6">
                    <p className="text-xs sm:text-sm text-[#4b4f52] mb-1.5 sm:mb-2">Tracking Number</p>
                    <p className="font-mono font-bold text-[#1d1e26] text-xs sm:text-sm">
                      {order.trackingNumber}
                    </p>
                  </div>
                )}

                {/* Estimated Delivery */}
                {order.estimatedDelivery && (
                  <div className="border-t border-[#4b4f52]/10 px-4 sm:px-6 md:px-8 py-4 sm:py-6">
                    <p className="text-xs sm:text-sm text-[#4b4f52] mb-1.5 sm:mb-2">Estimated Delivery</p>
                    <p className="font-semibold text-[#1d1e26] text-xs sm:text-sm">
                      {new Date(order.estimatedDelivery).toLocaleDateString()}
                    </p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}