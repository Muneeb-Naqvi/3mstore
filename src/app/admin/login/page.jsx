'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Mail, Lock, Shield } from 'lucide-react';
import Swal from 'sweetalert2';

export default function AdminLoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Hardcoded admin credentials
    const ADMIN_EMAIL = 'admin@3mstore.com';
    const ADMIN_PASSWORD = 'mujtaba5';

    if (formData.email === ADMIN_EMAIL && formData.password === ADMIN_PASSWORD) {
      // Store admin session in localStorage
      localStorage.setItem('adminSession', JSON.stringify({
        email: ADMIN_EMAIL,
        role: 'admin',
        loginTime: new Date().toISOString(),
      }));

      await Swal.fire({
        icon: 'success',
        title: 'Welcome Admin!',
        text: 'Login successful',
        timer: 1500,
        showConfirmButton: false,
      });

      router.push('/admin/dashboard');
    } else {
      await Swal.fire({
        icon: 'error',
        title: 'Access Denied',
        text: 'Invalid admin credentials',
      });
    }

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1d1e26] to-[#2d2e36] flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md bg-white rounded-3xl border border-[#e5e7eb] p-10 shadow-xl"
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#1d1e26] text-white rounded-2xl mb-4">
            <Shield size={32} />
          </div>
          <h1 className="text-4xl font-serif font-bold text-[#1d1e26] tracking-tight">
            Admin Login
          </h1>
          <p className="text-[#4b4f52] mt-3 text-lg">
            Access the admin dashboard
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="text-sm font-semibold text-[#1d1e26] block mb-2">
              Admin Email
            </label>
            <div className="relative">
              <Mail size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#4b4f52]" />
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="admin@3mstore.com"
                required
                className="w-full pl-12 pr-5 py-4 border border-[#e5e7eb] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#1d1e26] focus:border-transparent transition-all text-[#1d1e26] placeholder:text-[#4b4f52]/70"
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="text-sm font-semibold text-[#1d1e26] block mb-2">
              Admin Password
            </label>
            <div className="relative">
              <Lock size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#4b4f52]" />
              <input
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
                className="w-full pl-12 pr-5 py-4 border border-[#e5e7eb] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#1d1e26] focus:border-transparent transition-all text-[#1d1e26] placeholder:text-[#4b4f52]/70"
              />
            </div>
          </div>

          <motion.button
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={isLoading}
            className="w-full py-4 bg-[#1d1e26] hover:bg-[#2d2e36] text-white rounded-2xl font-semibold text-lg transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-lg shadow-[#1d1e26]/30"
          >
            {isLoading ? (
              'Signing in...'
            ) : (
              <>
                Sign In
                <Shield size={20} />
              </>
            )}
          </motion.button>
        </form>

        
      </motion.div>
    </div>
  );
}
