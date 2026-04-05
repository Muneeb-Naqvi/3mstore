'use client';

import { Suspense } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#eef2f3] flex items-center justify-center">Loading...</div>}>
      <OrderSuccessContent />
    </Suspense>
  );
}

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');

  return (
    <div className="min-h-screen bg-[#eef2f3] flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="max-w-md w-full text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex justify-center mb-6"
        >
          <CheckCircle 
            className="text-[#eb3223]" 
            size={80} 
            strokeWidth={1.5} 
          />
        </motion.div>

        <h1 className="text-4xl font-serif font-bold text-[#1d1e26] mb-4">
          Order Confirmed!
        </h1>
        
        <p className="text-lg text-[#4b4f52] mb-8">
          Thank you for your purchase. Your order has been placed successfully.
        </p>

        {orderId && (
          <div className="bg-white rounded-2xl border border-[#eef2f3] shadow-sm p-6 mb-8">
            <p className="text-sm text-[#4b4f52] mb-2">Order Number</p>
            <p className="text-2xl font-bold text-[#1d1e26] font-mono tracking-wider">
              {orderId}
            </p>
          </div>
        )}

        <div className="bg-white rounded-2xl p-6 mb-8 text-left shadow-sm border border-[#eef2f3]">
          <h3 className="font-bold text-[#1d1e26] mb-4 text-lg">What&apos;s Next?</h3>
          <ul className="space-y-4 text-sm text-[#4b4f52]">
            <li className="flex gap-3">
              <span className="text-[#eb3223] font-bold flex-shrink-0">1</span>
              <span>You&apos;ll receive a confirmation email shortly</span>
            </li>
            <li className="flex gap-3">
              <span className="text-[#eb3223] font-bold flex-shrink-0">2</span>
              <span>Order will be processed and shipped within 24 hours</span>
            </li>
            <li className="flex gap-3">
              <span className="text-[#eb3223] font-bold flex-shrink-0">3</span>
              <span>Track your order status anytime from your account</span>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <Link
            href="/orders"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#eb3223] hover:bg-[#b82625] text-white rounded-2xl transition-all duration-200 font-semibold shadow-sm active:scale-[0.985]"
          >
            View My Orders
            <ArrowRight size={20} />
          </Link>
          
          <Link
            href="/shop"
            className="w-full inline-block px-6 py-3.5 border-2 border-[#eb3223] text-[#eb3223] hover:bg-[#eb3223] hover:text-white rounded-2xl transition-all duration-200 font-semibold"
          >
            Continue Shopping
          </Link>
        </div>

        <p className="mt-10 text-sm text-[#4b4f52]">
          Questions? Contact our support team at{' '}
          <a 
            href="mailto:munemnaqvi512@gmail.com" 
            className="text-[#eb3223] hover:underline font-medium"
          >
            munemnaqvi512@gmail.com
          </a>
        </p>
      </motion.div>
    </div>
  );
}