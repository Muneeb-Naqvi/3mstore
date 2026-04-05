"use client";

import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';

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

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#4b4f52] text-[#eef2f3] dark:bg-[#1d1e26] dark:text-slate-100">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Newsletter Section */}
        <div className="border-b border-[#4b4f52]/50 dark:border-slate-800 py-8 sm:py-12">
          <div className="max-w-2xl">
            <h3 className="text-xl sm:text-2xl font-bold mb-2 text-white">
              Subscribe to Our Newsletter
            </h3>
            <p className="text-[#eef2f3]/80 text-sm mb-4">
              Get exclusive offers and latest tech updates.
            </p>
            <form className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-3 sm:px-4 py-2 sm:py-3 text-sm bg-white dark:bg-[#1d1e26] border border-[#4b4f52]/30 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#eb3223] text-[#1d1e26] dark:text-[#eef2f3]"
              />
              <button
                type="submit"
                className="px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base bg-[#eb3223] hover:bg-[#b82625] text-white rounded-lg transition-all font-medium whitespace-nowrap shadow-sm"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="py-8 sm:py-12 grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
          {/* About */}
          <div className="col-span-2 sm:col-span-1">
            <h4 className="font-bold text-base sm:text-lg mb-3 sm:mb-4 text-white">
              3M Store
            </h4>
            <p className="text-[#eef2f3]/80 text-xs sm:text-sm leading-relaxed">
              Your trusted source for premium smart tech accessories. 100% original products with fast delivery.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-base sm:text-lg mb-3 sm:mb-4 text-white">
              Quick Links
            </h4>
            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
              <li>
                <Link href="/shop" className="text-[#eef2f3]/80 hover:text-[#eb3223] transition-colors">
                  Shop
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-[#eef2f3]/80 hover:text-[#eb3223] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[#eef2f3]/80 hover:text-[#eb3223] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold text-base sm:text-lg mb-3 sm:mb-4 text-white">
              Support
            </h4>
            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
              <li>
                <Link href="#" className="text-[#eef2f3]/80 hover:text-[#eb3223] transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="#" className="text-[#eef2f3]/80 hover:text-[#eb3223] transition-colors">
                  Returns
                </Link>
              </li>
              <li>
                <Link href="#" className="text-[#eef2f3]/80 hover:text-[#eb3223] transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-base sm:text-lg mb-3 sm:mb-4 text-white">
              Contact
            </h4>
            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
              <li className="flex items-center gap-2 text-[#eef2f3]/80">
                <Phone size={14} />
                <span>+92 3245357046</span>
              </li>
              <li className="flex items-center gap-2 text-[#eef2f3]/80">
                <Mail size={14} />
                <span>munemnaqvi512@gmail.com</span>
              </li>
              <li className="flex items-start gap-2 text-[#eef2f3]/80">
                <MapPin size={14} className="mt-0.5 shrink-0" />
                <span>Faisalabad, Pakistan</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Links & Copyright */}
        <div className="border-t border-[#4b4f52]/50 dark:border-slate-800 py-6 sm:py-8">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 sm:gap-0">
            <p className="text-xs sm:text-sm text-[#eef2f3]/70">
              © {currentYear} 3M Store. All rights reserved.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://www.facebook.com/share/1AoybEF8hy/" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[#1877F2] rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform duration-300"
              >
                <FacebookIcon size={20} />
              </a>
              <a 
                href="https://www.instagram.com/3m_store72?igsh=NDQ2dTZlend6a3hh" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gradient-to-br from-[#833AB4] via-[#E4405F] to-[#FCAF45] rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform duration-300"
              >
                <InstagramIcon size={20} />
              </a>
              <a 
                href="https://www.tiktok.com/@3m.store5" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gradient-to-r from-[#00f2ea] to-[#ff0050] rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform duration-300"
              >
                <TikTokIcon size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
