'use client';

import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Zap, Package, Shield, Star, Watch, Headphones, Battery, Music, Plug, Zap as Lightning, Mail, Phone, MapPin, Clock, Award, Truck, RefreshCw, CreditCard, HeartHandshake, Tag, Percent } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect, useMemo } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import DealTimer from '@/components/DealTimer';

// ==================== HERO SLIDES (8 Images) ====================
const heroSlides = [
  {
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1920&h=1080&fit=crop",
    title: "3M Store",
    subtitle: "Premium Smartwatches",
    description: "Advanced health tracking, stylish designs & long battery life.",
    buttonText: "Shop Smartwatches",
    category: "smartwatches"
  },
  {
    image: "https://images.unsplash.com/photo-1652285698579-17a406c2e1e2?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "3M Store",
    subtitle: "True Wireless Earbuds",
    description: "Crystal clear sound with active noise cancellation.",
    buttonText: "Shop Earbuds",
    category: "earbuds"
  },
  {
    image: "https://images.unsplash.com/photo-1758218096054-ef3c7b56582c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "3M Store",
    subtitle: "High Capacity Power Banks",
    description: "Keep your devices charged anywhere, anytime.",
    buttonText: "Shop Power Banks",
    category: "powerbanks"
  },
  {
    image: "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=1920&h=1080&fit=crop",
    title: "3M Store",
    subtitle: "Studio Quality Headphones",
    description: "Deep bass, comfort & premium sound experience.",
    buttonText: "Shop Headphones",
    category: "headphones"
  },
  {
    image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=1920&h=1080&fit=crop",
    title: "3M Store",
    subtitle: "Fast Charging Cables",
    description: "Durable braided cables with high-speed data transfer.",
    buttonText: "Shop Cables",
    category: "datacables"
  },
  {
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=1920&h=1080&fit=crop",
    title: "3M Store",
    subtitle: "GaN Fast Chargers",
    description: "Compact, powerful & multi-port charging solutions.",
    buttonText: "Shop Adapters",
    category: "adapters"
  },
  {
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1920&h=1080&fit=crop",
    title: "3M Store",
    subtitle: "Next-Gen Wearables",
    description: "Smart fitness bands and advanced health monitors.",
    buttonText: "Explore Wearables",
    category: "smartwatches"
  },
  {
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&h=1080&fit=crop",
    title: "3M Store",
    subtitle: "Complete Tech Ecosystem",
    description: "Everything you need to stay connected and productive.",
    buttonText: "Shop All Accessories",
    category: "all"
  }
];

// Custom Facebook Icon Component
const FacebookIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

// Custom Instagram Icon Component
const InstagramIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

// Custom TikTok Icon Component
const TikTokIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [activeDeals, setActiveDeals] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [dealsLoading, setDealsLoading] = useState(true);

  // Embla Carousel Setup
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { 
      loop: true,
      align: 'center',
      duration: 30 
    },
    [Autoplay({ delay: 4800, stopOnInteraction: true })]
  );

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setCurrentIndex(emblaApi.selectedScrollSnap());
    };

    emblaApi.on('select', onSelect);
    onSelect();

    return () => emblaApi.off('select', onSelect);
  }, [emblaApi]);

  // Fetch Featured Products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products?limit=6', {
          cache: 'force-cache',
          next: { revalidate: 60 }
        });
        if (!res.ok) throw new Error('Failed to fetch');
        const data = await res.json();
        setFeaturedProducts(data.products || []);
      } catch (error) {
        console.error('[v0] Failed to fetch products:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
    
    // Prefetch shop products for instant loading
    if (typeof window !== 'undefined') {
      setTimeout(() => {
        fetch('/api/products?limit=12', {
          cache: 'force-cache',
          priority: 'low'
        }).catch(() => {});
      }, 2000);
    }
  }, []);

  // Fetch Active Deals
  useEffect(() => {
    const fetchDeals = async () => {
      try {
        const res = await fetch('/api/deals?active=true&limit=6');
        if (!res.ok) throw new Error('Failed to fetch');
        const data = await res.json();
        setActiveDeals(data.deals || []);
      } catch (error) {
        console.error('[v0] Failed to fetch deals:', error);
      } finally {
        setDealsLoading(false);
      }
    };

    fetchDeals();
  }, []);

  const categories = useMemo(() => [
    { name: 'Smart Watches', icon: <Watch className="text-[#eb3223]" size={32} />, href: '/shop?category=smartwatches', image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { name: 'Earbuds', icon: <Music className="text-[#eb3223]" size={32} />, href: '/shop?category=earbuds', image: 'https://images.unsplash.com/photo-1675317132583-75301c0d0287?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { name: 'Power Banks', icon: <Battery className="text-[#eb3223]" size={32} />, href: '/shop?category=powerbanks', image: 'https://images.unsplash.com/photo-1600577231598-31ea4cb50da3?q=80&w=715&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { name: 'Headphones', icon: <Headphones className="text-[#eb3223]" size={32} />, href: '/shop?category=headphones', image: 'https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=400&h=400&fit=crop' },
    { name: 'Cables', icon: <Plug className="text-[#eb3223]" size={32} />, href: '/shop?category=datacables', image: 'https://images.unsplash.com/photo-1756576357688-c637013d3483?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { name: 'Adapters', icon: <Lightning className="text-[#eb3223]" size={32} />, href: '/shop?category=adapters', image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400&h=400&fit=crop' },
  ], []);

  const whyChooseUs = [
    {
      icon: <Zap className="text-[#eb3223]" size={32} />,
      title: 'Fast Delivery',
      description: 'Get your products within 3-5 business days with reliable shipping',
    },
    {
      icon: <Package className="text-[#eb3223]" size={32} />,
      title: 'Best Prices',
      description: 'Competitive pricing on all premium tech accessories',
    },
    {
      icon: <Shield className="text-[#eb3223]" size={32} />,
      title: 'Original Products',
      description: '100% authentic products with manufacturer warranty',
    },
  ];

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      text: 'Great quality products and super fast delivery. Highly recommended!',
      rating: 5,
    },
    {
      name: 'Priya Sharma',
      text: 'Best prices I found online. Customer service was excellent.',
      rating: 5,
    },
    {
      name: 'Amit Patel',
      text: 'Authentic products with warranty. Worth every rupee!',
      rating: 5,
    },
  ];

  const features = [
    { icon: <Truck size={28} />, title: 'Free Shipping', desc: 'On orders above Rs. 5,000' },
    { icon: <RefreshCw size={28} />, title: 'Easy Returns', desc: '7-day return policy' },
    { icon: <CreditCard size={28} />, title: 'Secure Payment', desc: '100% secure checkout' },
    { icon: <HeartHandshake size={28} />, title: '24/7 Support', desc: 'Dedicated customer service' },
  ];

  return (
    <main className="bg-[#eef2f3] dark:bg-[#1d1e26]">
      {/* ===================== HERO SECTION WITH CAROUSEL ===================== */}
      <section className="relative min-h-[calc(100vh-56px)] sm:min-h-screen flex items-center justify-center overflow-hidden">
        {/* Embla Carousel */}
        <div className="absolute inset-0" ref={emblaRef}>
          <div className="flex h-full">
            {heroSlides.map((slide, index) => (
              <div key={index} className="relative flex-[0_0_100%] min-w-0 h-full">
                <Image
                  src={slide.image}
                  alt={slide.subtitle}
                  fill
                  className="object-cover"
                  priority={index === 0}
                  sizes="100vw"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/60 to-black/80" />
              </div>
            ))}
          </div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto text-center px-4 sm:px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-4 leading-none tracking-tighter drop-shadow-2xl">
                {heroSlides[currentIndex].title}
              </h1>

              <p className="text-2xl sm:text-4xl md:text-5xl font-light text-white/95 mb-6 sm:mb-8 drop-shadow-lg">
                {heroSlides[currentIndex].subtitle}
              </p>

              <p className="text-base sm:text-xl md:text-2xl text-white/80 mb-10 sm:mb-14 max-w-3xl mx-auto leading-relaxed">
                {heroSlides[currentIndex].description}
              </p>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-3 px-10 py-5 text-lg bg-[#eb3223] hover:bg-[#b82625] text-white rounded-2xl font-semibold transition-all duration-300 shadow-2xl shadow-[#eb3223]/50"
                >
                  {heroSlides[currentIndex].buttonText}
                  <ArrowRight size={26} />
                </Link>
              </motion.div>

              {/* Social Media Icons in Hero - Facebook, Instagram & TikTok */}
              <div className="flex justify-center gap-4 mt-10">
                <motion.a
                  href="https://www.facebook.com/share/1AoybEF8hy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -3 }}
                  className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-[#1877F2] transition-all duration-300"
                >
                  <FacebookIcon size={24} />
                </motion.a>
                <motion.a
                  href="https://www.instagram.com/3m_store72?igsh=NDQ2dTZlend6a3hh"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -3 }}
                  className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-[#E4405F] transition-all duration-300"
                >
                  <InstagramIcon size={24} />
                </motion.a>
                <motion.a
                  href="https://www.tiktok.com/@3m.store5"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -3 }}
                  className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-gradient-to-r hover:from-[#00f2ea] hover:to-[#ff0050] transition-all duration-300"
                >
                  <TikTokIcon size={24} />
                </motion.a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slide Dots */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => emblaApi?.scrollTo(index)}
              className={`transition-all duration-300 rounded-full ${
                index === currentIndex 
                  ? 'bg-white w-10 h-3' 
                  : 'bg-white/50 hover:bg-white/80 w-3 h-3'
              }`}
            />
          ))}
        </div>

        {/* Scroll Prompt */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 text-sm flex flex-col items-center gap-1.5">
          <span>Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-xl"
          >
            ↓
          </motion.div>
        </div>
      </section>

      {/* ===================== ACTIVE DEALS SECTION ===================== */}
      {activeDeals.length > 0 && (
        <section className="py-12 sm:py-16 px-3 sm:px-4 bg-gradient-to-r from-[#fff5f5] to-[#fff0f0] dark:from-[#2d1f1f] dark:to-[#2d1f1f]">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-8 sm:mb-12"
            >
              <div className="inline-flex items-center gap-2 bg-[#eb3223] text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
                <Zap size={16} className="animate-pulse" />
                <span>HOT DEALS</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#1d1e26] dark:text-white mb-3">
                Limited Time Offers
              </h2>
              <p className="text-[#4b4f52] dark:text-slate-400 max-w-2xl mx-auto">
                Don't miss out on these amazing deals! Grab them before they're gone.
              </p>
            </motion.div>

            {dealsLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="bg-white dark:bg-[#1d1e26] rounded-2xl h-96 animate-pulse" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {activeDeals.map((deal, index) => (
                  <motion.div
                    key={deal._id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -6 }}
                    className="bg-white dark:bg-[#1d1e26] rounded-2xl overflow-hidden border-2 border-[#eb3223]/30 hover:border-[#eb3223] hover:shadow-2xl hover:shadow-[#eb3223]/20 transition-all duration-300 cursor-pointer h-full flex flex-col"
                    onClick={() => window.location.href = `/products/${deal.product?._id}`}
                  >
                    <div className="relative w-full aspect-square bg-[#f1f3f5] dark:bg-slate-800">
                      {deal.image && (
                        <Image
                          src={deal.image}
                          alt={deal.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover"
                        />
                      )}
                      {/* Badge */}
                      {deal.badge && (
                        <div className="absolute top-3 left-3">
                          <span className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase shadow-lg ${
                            deal.badge === 'hot' ? 'bg-red-500 text-white' :
                            deal.badge === 'new' ? 'bg-blue-500 text-white' :
                            deal.badge === 'limited' ? 'bg-orange-500 text-white' :
                            deal.badge === 'flash' ? 'bg-yellow-500 text-black' :
                            deal.badge === 'bestseller' ? 'bg-purple-500 text-white' :
                            'bg-gray-500 text-white'
                          }`}
                          >
                            {deal.badge === 'flash' && <Zap size={12} className="inline mr-1" />}
                            {deal.badge}
                          </span>
                        </div>
                      )}
                      {/* Discount Badge */}
                      <div className="absolute top-3 right-3">
                        <span className="bg-[#eb3223] text-white px-3 py-1.5 rounded-full text-sm font-bold shadow-lg flex items-center gap-1">
                          <Percent size={14} />
                          {deal.discountPercentage}% OFF
                        </span>
                      </div>
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <h3 className="font-semibold text-lg text-[#1d1e26] dark:text-white line-clamp-2 mb-2 leading-tight">
                        {deal.productName || deal.title}
                      </h3>
                      <p className="text-sm text-[#4b4f52] dark:text-slate-400 line-clamp-2 mb-4">
                        {deal.description}
                      </p>
                      
                      {/* Price Section */}
                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-2xl font-bold text-[#eb3223]">
                          Rs. {deal.salePrice.toLocaleString()}
                        </span>
                        <span className="text-gray-400 line-through text-sm">
                          Rs. {deal.originalPrice.toLocaleString()}
                        </span>
                      </div>

                      {/* Timer */}
                      <div className="mt-auto pt-4 border-t border-gray-100 dark:border-slate-700">
                        <DealTimer endDate={deal.endDate} startDate={deal.startDate} />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            <div className="text-center mt-10">
              <Link
                href="/shop"
                className="inline-flex items-center gap-3 px-8 py-3.5 text-base bg-[#eb3223] hover:bg-[#b82625] text-white rounded-xl font-semibold transition-all duration-300 shadow-lg shadow-[#eb3223]/30"
              >
                View All Deals
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ===================== FEATURES BAR ===================== */}
      <section className="bg-[#eb3223] py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-3 text-white"
              >
                <div className="text-white/90">{feature.icon}</div>
                <div>
                  <h4 className="font-semibold text-sm">{feature.title}</h4>
                  <p className="text-xs text-white/80">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== CATEGORIES SECTION ===================== */}
      <section className="py-12 sm:py-20 px-3 sm:px-4 max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-2xl sm:text-4xl font-serif font-bold text-center mb-8 sm:mb-16 text-[#1d1e26] dark:text-white"
        >
          Featured Categories
        </motion.h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <Link
                href={category.href}
                className="block bg-white dark:bg-[#1d1e26] rounded-xl overflow-hidden border border-[#e5e7eb] dark:border-slate-700 hover:shadow-xl hover:border-[#eb3223]/30 transition-all duration-300 group"
              >
                <div className="relative h-32 sm:h-40 overflow-hidden">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-4 text-center">
                  <div className="flex justify-center mb-2 group-hover:scale-110 transition-transform">
                    {category.icon}
                  </div>
                  <h3 className="font-semibold text-base text-[#1d1e26] dark:text-white">{category.name}</h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===================== FEATURED PRODUCTS SECTION ===================== */}
      <section className="py-12 sm:py-20 px-3 sm:px-4 bg-white dark:bg-[#1d1e26]">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-2xl sm:text-4xl font-serif font-bold text-center mb-8 sm:mb-16 text-[#1d1e26] dark:text-white"
          >
            Featured Products
          </motion.h2>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-[#f8f9fa] dark:bg-slate-800 rounded-2xl h-80 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProducts.map((product, index) => (
                <motion.div
                  key={product._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -6 }}
                  className="bg-white dark:bg-[#1d1e26] rounded-2xl overflow-hidden border border-[#e5e7eb] dark:border-slate-700 hover:shadow-2xl hover:border-[#eb3223]/20 transition-all duration-300 cursor-pointer h-full flex flex-col"
                  onClick={() => window.location.href = `/products/${product._id}`}
                >
                  <div className="relative w-full aspect-square bg-[#f1f3f5] dark:bg-slate-800">
                    {product.images && product.images[0] && (
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <p className="text-xs font-semibold text-[#eb3223] uppercase tracking-widest mb-2">{product.category}</p>
                    <h3 className="font-semibold text-lg text-[#1d1e26] dark:text-white line-clamp-2 mb-3 leading-tight">
                      {product.name}
                    </h3>
                    <div className="flex justify-between items-center mt-auto">
                      <p className="text-2xl font-bold text-[#1d1e26] dark:text-white">
                        Rs. {product.price.toLocaleString()}
                      </p>
                      <div className="flex items-center gap-1">
                        <Star size={18} className="fill-yellow-400 text-yellow-400" />
                        <span className="text-sm text-[#4b4f52] dark:text-slate-400">({product.reviews})</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link
              href="/shop"
              className="inline-flex items-center gap-3 px-8 py-3.5 text-base border-2 border-[#eb3223] text-[#eb3223] hover:bg-[#eb3223] hover:text-white rounded-xl font-semibold transition-all duration-300"
            >
              View All Products
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* ===================== WHY CHOOSE US ===================== */}
      <section className="py-12 sm:py-20 px-3 sm:px-4 max-w-7xl mx-auto bg-[#eef2f3] dark:bg-[#1d1e26]">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-2xl sm:text-4xl font-serif font-bold text-center mb-8 sm:mb-16 text-[#1d1e26] dark:text-white"
        >
          Why Choose 3M Store
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {whyChooseUs.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-[#1d1e26] rounded-2xl p-8 border border-[#e5e7eb] dark:border-slate-700 text-center hover:shadow-xl transition-all duration-300"
            >
              <div className="flex justify-center mb-6">{item.icon}</div>
              <h3 className="text-2xl font-semibold text-[#1d1e26] dark:text-white mb-4">{item.title}</h3>
              <p className="text-[#4b4f52] dark:text-slate-400 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===================== BARCODE SECTION ===================== */}
      <section className="py-16 sm:py-20 px-3 sm:px-4 bg-gradient-to-br from-[#f8f9fa] to-[#eef2f3] dark:from-[#1d1e26] dark:to-[#252631]">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl sm:text-4xl font-serif font-bold mb-4 text-[#1d1e26] dark:text-white">
              Scan & Connect
            </h2>
            <p className="text-lg text-[#4b4f52] dark:text-slate-400 max-w-md mx-auto">
              Scan the QR codes to follow us on Instagram or Tiktok
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-2xl mx-auto">
            {/* Instagram Barcode */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white dark:bg-[#1d1e26] rounded-3xl p-8 border border-[#e5e7eb] dark:border-slate-700 shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-gradient-to-br from-[#833AB4] via-[#E4405F] to-[#FCAF45] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <InstagramIcon size={32} />
                </div>
                <h3 className="text-xl font-bold text-[#1d1e26] dark:text-white mb-2">Instagram</h3>
                <p className="text-sm text-[#4b4f52] dark:text-slate-400 mb-6 text-center">Follow us for latest updates & offers</p>
                <div className="relative w-48 h-48 bg-white rounded-2xl p-4 shadow-inner">
                  <Image
                    src="/barcodes/i.jpeg"
                    alt="Instagram QR Code"
                    fill
                    className="object-contain rounded-xl"
                  />
                </div>
                <p className="mt-4 text-xs text-[#4b4f52] dark:text-slate-500">@3m_store72</p>
              </div>
            </motion.div>

            {/* Login Barcode */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white dark:bg-[#1d1e26] rounded-3xl p-8 border border-[#e5e7eb] dark:border-slate-700 shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-gradient-to-br from-[#00f2ea] to-[#ff0050] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="text-white">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-[#1d1e26] dark:text-white mb-2">Tik Tok</h3>
                <p className="text-sm text-[#4b4f52] dark:text-slate-400 mb-6 text-center">Follow us for latest updates & offers</p>
                <div className="relative w-48 h-48 bg-white rounded-2xl p-4 shadow-inner">
                  <Image
                    src="/barcodes/t.jpeg"
                    alt="Login QR Code"
                    fill
                    className="object-contain rounded-xl"
                  />
                </div>
                <p className="mt-4 text-xs text-[#4b4f52] dark:text-slate-500">@3m.store5</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===================== TESTIMONIALS ===================== */}
      <section className="py-12 sm:py-20 px-3 sm:px-4 bg-white dark:bg-[#1d1e26]">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-2xl sm:text-4xl font-serif font-bold text-center mb-8 sm:mb-16 text-[#1d1e26] dark:text-white"
          >
            What Our Customers Say
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#f8f9fa] dark:bg-slate-900 rounded-2xl p-8 border border-[#e5e7eb] dark:border-slate-700"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={22} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-base text-[#4b4f52] dark:text-slate-400 mb-6 italic leading-relaxed">
                  "{testimonial.text}"
                </p>
                <p className="font-semibold text-[#1d1e26] dark:text-white">— {testimonial.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== NEWSLETTER ===================== */}
      <section className="py-16 sm:py-20 px-3 sm:px-4 max-w-4xl mx-auto text-center bg-[#eef2f3] dark:bg-[#1d1e26]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-4 text-[#1d1e26] dark:text-white">
            Subscribe to Our Newsletter
          </h2>
          <p className="text-lg text-[#4b4f52] dark:text-slate-400 mb-8 max-w-md mx-auto">
            Get exclusive offers and latest tech updates delivered to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3.5 text-base bg-white dark:bg-slate-800 border border-[#e5e7eb] dark:border-slate-700 rounded-2xl focus:outline-none focus:border-[#eb3223] focus:ring-1 focus:ring-[#eb3223]"
            />
            <button
              type="submit"
              className="px-8 py-3.5 text-base bg-[#eb3223] hover:bg-[#b82625] text-white rounded-2xl font-semibold transition-all duration-300 whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </motion.div>
      </section>
    </main>
  );
}
