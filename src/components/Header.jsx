'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { useCartStore } from '@/store/cartStore';
import { useUIStore } from '@/store/uiStore';
import { ShoppingCart, Menu, X, User, LogOut } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';

export function Header() {
  const { data: session } = useSession();
  const cartTotal = useCartStore((state) => state.getTotalItems());
  const { isMobileMenuOpen, toggleMobileMenu, closeMobileMenu } = useUIStore();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const menuItems = [
    { label: 'Shop', href: '/shop' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ];

  // Prefetch shop products on hover
  const prefetchShopProducts = () => {
    if (typeof window !== 'undefined') {
      fetch('/api/products?limit=12', {
        cache: 'force-cache',
        priority: 'low'
      }).catch(() => {});
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#eef2f3] border-b border-[#4b4f52]/20 dark:bg-[#1d1e26] dark:border-[#4b4f52]/30">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16">
          {/* Logo */}
          <Link
            href="/"
            className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#1d1e26] dark:text-white"
          >
            3M
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8 lg:gap-10">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onMouseEnter={item.label === 'Shop' ? prefetchShopProducts : undefined}
                className="text-sm lg:text-base font-medium text-[#4b4f52] hover:text-[#eb3223] dark:text-[#eef2f3]/80 dark:hover:text-[#eb3223] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right Section: Cart + Auth + Mobile Toggle */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Cart Icon */}
            <Link
              href="/cart"
              className="relative p-2 hover:bg-[#4b4f52]/10 dark:hover:bg-[#4b4f52]/20 rounded-xl transition-colors group"
            >
              <ShoppingCart 
                size={22} 
                className="text-[#1d1e26] dark:text-white group-hover:scale-110 transition-transform" 
              />
              {cartTotal > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#eb3223] text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                  {cartTotal > 9 ? '9+' : cartTotal}
                </span>
              )}
            </Link>

            {/* Auth Section */}
            {session ? (
              <div className="relative hidden sm:block">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="p-2 hover:bg-[#4b4f52]/10 dark:hover:bg-[#4b4f52]/20 rounded-xl transition-colors"
                >
                  <User 
                    size={22} 
                    className="text-[#1d1e26] dark:text-white" 
                  />
                </button>

                {isDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    className="absolute right-0 top-full mt-3 w-56 bg-white dark:bg-[#1d1e26] rounded-2xl shadow-xl border border-[#4b4f52]/20 dark:border-[#4b4f52]/40 overflow-hidden"
                  >
                    <div className="p-4 border-b border-[#4b4f52]/10 dark:border-[#4b4f52]/30">
                      <p className="font-semibold text-[#1d1e26] dark:text-white">
                        {session.user?.name}
                      </p>
                    </div>

                    <div className="p-2">
                      <Link
                        href="/orders"
                        className="flex items-center gap-3 px-4 py-3 text-sm text-[#4b4f52] hover:bg-[#4b4f52]/5 dark:hover:bg-[#4b4f52]/10 hover:text-[#eb3223] dark:text-[#eef2f3]/80 dark:hover:text-[#eb3223] rounded-xl transition-all"
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        My Orders
                      </Link>

                      <button
                        onClick={() => {
                          signOut({ redirect: true, redirectUrl: '/' });
                          setIsDropdownOpen(false);
                        }}
                        className="flex items-center gap-3 w-full px-4 py-3 text-sm text-[#b82625] hover:bg-[#4b4f52]/5 dark:hover:bg-[#4b4f52]/10 hover:text-[#eb3223] rounded-xl transition-all"
                      >
                        <LogOut size={18} />
                        Logout
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            ) : (
              <Link
                href="/auth/login"
                className="hidden sm:block px-6 py-2.5 text-sm font-semibold bg-[#eb3223] hover:bg-[#b82625] active:bg-[#b82625] text-white rounded-2xl transition-all duration-200 active:scale-[0.97]"
              >
                Sign In
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="md:hidden p-2 hover:bg-[#4b4f52]/10 dark:hover:bg-[#4b4f52]/20 rounded-xl transition-colors"
            >
              {isMobileMenuOpen ? (
                <X size={24} className="text-[#1d1e26] dark:text-white" />
              ) : (
                <Menu size={24} className="text-[#1d1e26] dark:text-white" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-[#4b4f52]/20 dark:border-[#4b4f52]/30 bg-[#eef2f3] dark:bg-[#1d1e26]"
          >
            <div className="px-4 py-6 space-y-2">
              {menuItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={item.label === 'Shop' ? prefetchShopProducts : undefined}
                  className="block px-5 py-4 text-base font-medium text-[#4b4f52] hover:text-[#eb3223] dark:text-[#eef2f3]/80 dark:hover:text-[#eb3223] rounded-2xl transition-colors"
                  onClick={closeMobileMenu}
                >
                  {item.label}
                </Link>
              ))}

              {!session && (
                <Link
                  href="/auth/login"
                  className="block mx-4 mt-6 text-center py-4 bg-[#eb3223] hover:bg-[#b82625] text-white font-semibold rounded-2xl transition-all active:scale-[0.97]"
                  onClick={closeMobileMenu}
                >
                  Sign In
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </nav>
    </header>
  );
}