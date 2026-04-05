'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { useCartStore } from '@/store/cartStore';
import { motion } from 'framer-motion';
import { ArrowLeft, Loader } from 'lucide-react';
import Link from 'next/link';
import Swal from 'sweetalert2';

const countries = [
  'Pakistan',
  'India',
  'United States',
  'United Kingdom',
  'Canada',
  'Australia',
  'Germany',
  'France',
  'China',
  'Japan',
  'Saudi Arabia',
  'UAE',
  'Bangladesh',
  'Sri Lanka',
  'Nepal',
  'Other',
];

const paymentMethods = [
  { value: 'cod', label: 'Cash on Delivery (COD)', description: 'Pay when you receive your order' },
  { value: 'easypaisa', label: 'EasyPaisa', description: 'Pay via EasyPaisa mobile wallet' },
  { value: 'bank_transfer', label: 'Bank Transfer', description: 'Direct bank transfer' },
];

// Email validation function
function validateEmail(email) {
  if (!email || typeof email !== 'string') {
    return { valid: false, error: 'Email is required' };
  }
  
  // Basic format validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { valid: false, error: 'Invalid email format' };
  }
  
  // Check for common fake email patterns
  const fakePatterns = [
    /^test@/i,
    /^fake@/i,
    /^example@/i,
    /^temp@/i,
    /^dummy@/i,
    /^asdf@/i,
    /^qwerty@/i,
    /^123@/i,
    /^abc@/i,
    /@test\./i,
    /@fake\./i,
    /@example\./i,
    /@temp\./i,
    /@dummy\./i,
    /@asdf\./i,
    /@qwerty\./i,
    /@123\./i,
    /@abc\./i,
    /\.test$/i,
    /\.fake$/i,
    /\.example$/i,
    /\.temp$/i,
    /\.dummy$/i,
    /\.asdf$/i,
    /\.qwerty$/i,
    /\.123$/i,
    /\.abc$/i,
  ];
  
  for (const pattern of fakePatterns) {
    if (pattern.test(email)) {
      return { valid: false, error: 'Please use a valid email address' };
    }
  }
  
  // Check for valid domain extensions
  const validDomains = [
    '.com', '.org', '.net', '.edu', '.gov', '.io', '.co', '.pk', '.com.pk',
    '.co.uk', '.de', '.fr', '.jp', '.cn', '.in', '.au', '.ca', '.br', '.ru',
    '.za', '.mx', '.it', '.es', '.nl', '.se', '.no', '.dk', '.fi', '.pl',
    '.be', '.at', '.ch', '.ie', '.pt', '.gr', '.cz', '.hu', '.ro', '.bg',
    '.hr', '.sk', '.si', '.lt', '.lv', '.ee', '.cy', '.mt', '.lu', '.is',
  ];
  
  const hasValidDomain = validDomains.some(domain => 
    email.toLowerCase().endsWith(domain)
  );
  
  if (!hasValidDomain) {
    return { valid: false, error: 'Please use a valid email domain' };
  }
  
  return { valid: true, error: null };
}

export default function CheckoutPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [mounted, setMounted] = useState(false);
  const items = useCartStore((state) => state.items);
  const getTotalPrice = useCartStore((state) => state.getTotalPrice);
  const clearCart = useCartStore((state) => state.clearCart);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'Pakistan',
    paymentMethod: 'cod',
  });
  const [showPaymentDetails, setShowPaymentDetails] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && status === 'unauthenticated') {
      router.push('/auth/login');
    }
  }, [mounted, status, router]);

  if (!mounted || status === 'loading') {
    return <div className="min-h-screen bg-[#1d1e26] flex items-center justify-center">Loading...</div>;
  }

  if (!session) {
    return null;
  }

  const totalPrice = getTotalPrice();
  const shipping = totalPrice > 5000 ? 0 : 199;
  const taxAmount = Math.round(totalPrice * 0.18);
  const finalTotal = totalPrice + shipping + taxAmount;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    
    // Show payment details when easypaisa or bank_transfer is selected
    if (name === 'paymentMethod' && (value === 'easypaisa' || value === 'bank_transfer')) {
      setShowPaymentDetails(true);
    } else if (name === 'paymentMethod') {
      setShowPaymentDetails(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Validate email before submitting
    const emailValidation = validateEmail(formData.email);
    if (!emailValidation.valid) {
      await Swal.fire({
        icon: 'error',
        title: 'Invalid Email',
        text: emailValidation.error,
        confirmButtonColor: '#eb3223',
      });
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map(item => ({
            productId: item.productId,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            image: item.image,
          })),
          shippingAddress: {
            fullName: formData.fullName,
            email: formData.email,
            street: formData.street,
            city: formData.city,
            state: formData.state,
            zipCode: formData.zipCode,
            country: formData.country,
            phone: formData.phone,
          },
          totalAmount: finalTotal,
          paymentMethod: formData.paymentMethod,
        }),
      });

      const data = await response.json();
      console.log('[v0] Order response:', data);

      if (response.ok) {
        clearCart();
        await Swal.fire({
          icon: 'success',
          title: 'Order Placed!',
          text: 'Your order has been placed successfully',
          timer: 1500,
          showConfirmButton: false,
        });
        router.push(`/order-success?orderId=${data.order.orderNumber}`);
      } else {
        await Swal.fire({
          icon: 'error',
          title: 'Order Failed',
          text: data.error || 'Failed to place order',
          confirmButtonColor: '#eb3223',
        });
      }
    } catch (error) {
      console.error('[v0] Checkout error:', error);
      await Swal.fire({
        icon: 'error',
        title: 'Error',
        text: error.message || 'An error occurred. Please try again.',
        confirmButtonColor: '#eb3223',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#1d1e26] flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-xl text-[#eef2f3] mb-8">Your cart is empty</p>
          <Link
            href="/shop"
            className="inline-block px-8 py-3 bg-[#eb3223] text-white rounded-lg hover:bg-[#b82625] transition-all font-semibold"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#1d1e26] py-6 sm:py-8 md:py-12">
      <div className="max-w-6xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <Link
          href="/cart"
          className="inline-flex items-center gap-1.5 sm:gap-2 text-[#eb3223] hover:text-[#b82625] transition-colors mb-4 sm:mb-6 md:mb-8 font-medium text-sm sm:text-base"
        >
          <ArrowLeft size={16} />
          Back to Cart
        </Link>

        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-[#eef2f3] tracking-tight mb-6 sm:mb-8 md:mb-12">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={handleSubmit}
              className="bg-[#1d1e26] border border-[#4b4f52] rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 lg:p-10 shadow-xl"
            >
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#eef2f3] mb-4 sm:mb-6 md:mb-8">Shipping Address</h2>

              <div className="space-y-4 sm:space-y-5 md:space-y-6">
                <div>
                  <label className="text-xs sm:text-sm font-semibold text-[#eef2f3] block mb-1.5 sm:mb-2">Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    className="w-full px-3 sm:px-4 md:px-5 py-2.5 sm:py-3 bg-[#1d1e26] border border-[#4b4f52] rounded-lg sm:rounded-xl text-[#eef2f3] placeholder:text-[#4b4f52] focus:outline-none focus:border-[#eb3223] transition-colors text-sm sm:text-base"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 md:gap-6">
                  <div>
                    <label className="text-xs sm:text-sm font-semibold text-[#eef2f3] block mb-1.5 sm:mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-3 sm:px-4 md:px-5 py-2.5 sm:py-3 bg-[#1d1e26] border border-[#4b4f52] rounded-lg sm:rounded-xl text-[#eef2f3] placeholder:text-[#4b4f52] focus:outline-none focus:border-[#eb3223] transition-colors text-sm sm:text-base"
                    />
                  </div>
                  <div>
                    <label className="text-xs sm:text-sm font-semibold text-[#eef2f3] block mb-1.5 sm:mb-2">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-3 sm:px-4 md:px-5 py-2.5 sm:py-3 bg-[#1d1e26] border border-[#4b4f52] rounded-lg sm:rounded-xl text-[#eef2f3] placeholder:text-[#4b4f52] focus:outline-none focus:border-[#eb3223] transition-colors text-sm sm:text-base"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs sm:text-sm font-semibold text-[#eef2f3] block mb-1.5 sm:mb-2">Street Address</label>
                  <input
                    type="text"
                    name="street"
                    value={formData.street}
                    onChange={handleChange}
                    required
                    className="w-full px-3 sm:px-4 md:px-5 py-2.5 sm:py-3 bg-[#1d1e26] border border-[#4b4f52] rounded-lg sm:rounded-xl text-[#eef2f3] placeholder:text-[#4b4f52] focus:outline-none focus:border-[#eb3223] transition-colors text-sm sm:text-base"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 md:gap-6">
                  <div>
                    <label className="text-xs sm:text-sm font-semibold text-[#eef2f3] block mb-1.5 sm:mb-2">City</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      required
                      className="w-full px-3 sm:px-4 md:px-5 py-2.5 sm:py-3 bg-[#1d1e26] border border-[#4b4f52] rounded-lg sm:rounded-xl text-[#eef2f3] placeholder:text-[#4b4f52] focus:outline-none focus:border-[#eb3223] transition-colors text-sm sm:text-base"
                    />
                  </div>
                  <div>
                    <label className="text-xs sm:text-sm font-semibold text-[#eef2f3] block mb-1.5 sm:mb-2">State</label>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      required
                      className="w-full px-3 sm:px-4 md:px-5 py-2.5 sm:py-3 bg-[#1d1e26] border border-[#4b4f52] rounded-lg sm:rounded-xl text-[#eef2f3] placeholder:text-[#4b4f52] focus:outline-none focus:border-[#eb3223] transition-colors text-sm sm:text-base"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 md:gap-6">
                  <div>
                    <label className="text-xs sm:text-sm font-semibold text-[#eef2f3] block mb-1.5 sm:mb-2">ZIP Code</label>
                    <input
                      type="text"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleChange}
                      required
                      className="w-full px-3 sm:px-4 md:px-5 py-2.5 sm:py-3 bg-[#1d1e26] border border-[#4b4f52] rounded-lg sm:rounded-xl text-[#eef2f3] placeholder:text-[#4b4f52] focus:outline-none focus:border-[#eb3223] transition-colors text-sm sm:text-base"
                    />
                  </div>
                  <div>
                    <label className="text-xs sm:text-sm font-semibold text-[#eef2f3] block mb-1.5 sm:mb-2">Country</label>
                    <select
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      required
                      className="w-full px-3 sm:px-4 md:px-5 py-2.5 sm:py-3 bg-[#1d1e26] border border-[#4b4f52] rounded-lg sm:rounded-xl text-[#eef2f3] focus:outline-none focus:border-[#eb3223] transition-colors text-sm sm:text-base"
                    >
                      {countries.map((country) => (
                        <option key={country} value={country}>
                          {country}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="pt-6 sm:pt-8 border-t border-[#4b4f52]">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-[#eef2f3] mb-4 sm:mb-5">Payment Method</h3>
                  <div className="space-y-3 sm:space-y-4">
                    {paymentMethods.map((method) => (
                      <label
                        key={method.value}
                        className="flex items-start gap-3 sm:gap-4 cursor-pointer group p-3 sm:p-4 border border-[#4b4f52] rounded-lg sm:rounded-xl hover:border-[#eb3223] transition-colors"
                      >
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={method.value}
                          checked={formData.paymentMethod === method.value}
                          onChange={handleChange}
                          className="w-4 h-4 sm:w-5 sm:h-5 accent-[#eb3223] mt-0.5 sm:mt-1"
                        />
                        <div>
                          <span className="text-sm sm:text-base text-[#eef2f3] group-hover:text-white transition-colors font-semibold">
                            {method.label}
                          </span>
                          <p className="text-xs sm:text-sm text-[#4b4f52] mt-0.5 sm:mt-1">{method.description}</p>
                        </div>
                      </label>
                    ))}
                  </div>

                  {/* Payment Details Section */}
                  {showPaymentDetails && (
                    <div className="mt-6 sm:mt-8 p-4 sm:p-6 bg-[#2a2b33] border border-[#4b4f52] rounded-lg sm:rounded-xl">
                      {formData.paymentMethod === 'easypaisa' && (
                        <div>
                          <h4 className="text-base sm:text-lg font-bold text-[#eef2f3] mb-3 sm:mb-4">EasyPaisa Payment Details</h4>
                          <div className="space-y-2 sm:space-y-3">
                            <div className="flex justify-between items-center">
                              <span className="text-xs sm:text-sm text-[#4b4f52]">EasyPaisa Number:</span>
                              <span className="text-sm sm:text-base text-[#eef2f3] font-semibold">03271333420</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-xs sm:text-sm text-[#4b4f52]">Account Name:</span>
                              <span className="text-sm sm:text-base text-[#eef2f3] font-semibold">Syed Munem Hassan Naqvi</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {formData.paymentMethod === 'bank_transfer' && (
                        <div>
                          <h4 className="text-base sm:text-lg font-bold text-[#eef2f3] mb-3 sm:mb-4">Bank Transfer Details</h4>
                          <div className="space-y-2 sm:space-y-3">
                            <div className="flex justify-between items-center">
                              <span className="text-xs sm:text-sm text-[#4b4f52]">Bank Name:</span>
                              <span className="text-sm sm:text-base text-[#eef2f3] font-semibold">Bank Al Habib Limited</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-xs sm:text-sm text-[#4b4f52]">IBAN:</span>
                              <span className="text-sm sm:text-base text-[#eef2f3] font-semibold">PK36BAHL1234567890123456</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-xs sm:text-sm text-[#4b4f52]">Account Name:</span>
                              <span className="text-sm sm:text-base text-[#eef2f3] font-semibold">Syed Mesum Hassan Naqvi</span>
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-[#1d1e26] border border-[#eb3223] rounded-lg">
                        <p className="text-xs sm:text-sm text-[#eef2f3] font-semibold mb-2">
                          Customer my transfer payment in this account
                        </p>
                        <p className="text-xs sm:text-sm text-[#4b4f52]">
                          Send Payment proof screenshot on WhatsApp: <span className="text-[#eb3223] font-semibold">03245357046</span>
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <motion.button
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-6 sm:mt-8 md:mt-10 py-3 sm:py-4 bg-[#eb3223] hover:bg-[#b82625] text-white rounded-xl sm:rounded-2xl font-semibold text-base sm:text-lg flex items-center justify-center gap-2 sm:gap-3 transition-all disabled:opacity-70 shadow-lg shadow-[#eb3223]/30"
              >
                {isSubmitting ? (
                  <>
                    <Loader size={20} className="animate-spin" />
                    Processing Order...
                  </>
                ) : (
                  'Place Secure Order'
                )}
              </motion.button>
            </motion.form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#1d1e26] border border-[#4b4f52] rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 sticky top-8 shadow-xl"
            >
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#eef2f3] mb-4 sm:mb-6 md:mb-8">Order Summary</h2>

              <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6 md:mb-8 max-h-60 sm:max-h-72 md:max-h-80 overflow-y-auto pr-2">
                {items.map((item) => (
                  <div key={item.productId} className="flex justify-between text-[#eef2f3]">
                    <span className="text-xs sm:text-sm text-[#4b4f52]">
                      {item.name} × {item.quantity}
                    </span>
                    <span className="font-semibold text-xs sm:text-sm">
                      Rs. {(item.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-[#4b4f52] pt-4 sm:pt-6 space-y-3 sm:space-y-4 text-[#eef2f3]">
                <div className="flex justify-between text-[#4b4f52]">
                  <span className="text-xs sm:text-sm">Subtotal</span>
                  <span className="text-xs sm:text-sm">Rs. {totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-[#4b4f52]">
                  <span className="text-xs sm:text-sm">Tax (18% GST)</span>
                  <span className="text-xs sm:text-sm">Rs. {taxAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-[#4b4f52]">
                  <span className="text-xs sm:text-sm">Shipping</span>
                  <span className={`text-xs sm:text-sm ${shipping === 0 ? 'text-emerald-400' : ''}`}>
                    {shipping === 0 ? 'FREE' : `Rs. ${shipping}`}
                  </span>
                </div>

                <div className="border-t border-[#4b4f52] pt-4 sm:pt-6 flex justify-between text-xl sm:text-2xl font-bold text-[#eef2f3]">
                  <span>Total</span>
                  <span>Rs. {finalTotal.toLocaleString()}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
