'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { User, Mail, Lock, ArrowRight } from 'lucide-react';
import { signIn } from 'next-auth/react';
import Swal from 'sweetalert2';

export default function SignupPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);

    if (formData.password !== formData.confirmPassword) {
      await Swal.fire({
        icon: 'error',
        title: 'Password Mismatch',
        text: 'Passwords do not match',
      });
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          confirmPassword: formData.confirmPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        await Swal.fire({
          icon: 'error',
          title: 'Signup Failed',
          text: data.error || 'Signup failed. Please try again.',
        });
      } else {
        await Swal.fire({
          icon: 'success',
          title: 'Account Created!',
          text: 'Account created successfully! Signing you in...',
          timer: 1500,
          showConfirmButton: false,
        });

        setTimeout(() => {
          signIn('credentials', {
            email: formData.email,
            password: formData.password,
            redirect: true,
            callbackUrl: '/',
          });
        }, 1500);
      }
    } catch (err) {
      await Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'An unexpected error occurred. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#eef2f3] flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md bg-white rounded-3xl border border-[#e5e7eb] p-10 shadow-xl"
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#eb3223] text-white rounded-2xl mb-4">
            <span className="text-3xl font-bold">3M</span>
          </div>
          <h1 className="text-4xl font-serif font-bold text-[#1d1e26] tracking-tight">
            Create Account
          </h1>
          <p className="text-[#4b4f52] mt-3 text-lg">
            Join 3M Store and start shopping
          </p>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-red-50 border border-red-200 rounded-2xl text-[#b82625] text-sm font-medium"
          >
            {error}
          </motion.div>
        )}

        {success && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-[#eb3223]/10 border border-[#eb3223]/20 rounded-2xl text-[#eb3223] text-sm font-medium"
          >
            {success}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="text-sm font-semibold text-[#1d1e26] block mb-2">
              Full Name
            </label>
            <div className="relative">
              <User size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#4b4f52]" />
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                required
                minLength={3}
                className="w-full pl-12 pr-5 py-4 border border-[#e5e7eb] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#eb3223] focus:border-transparent transition-all text-[#1d1e26] placeholder:text-[#4b4f52]/70"
              />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="text-sm font-semibold text-[#1d1e26] block mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#4b4f52]" />
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                required
                className="w-full pl-12 pr-5 py-4 border border-[#e5e7eb] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#eb3223] focus:border-transparent transition-all text-[#1d1e26] placeholder:text-[#4b4f52]/70"
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="text-sm font-semibold text-[#1d1e26] block mb-2">
              Password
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
                minLength={6}
                className="w-full pl-12 pr-5 py-4 border border-[#e5e7eb] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#eb3223] focus:border-transparent transition-all text-[#1d1e26] placeholder:text-[#4b4f52]/70"
              />
            </div>
          </div>

          <div>
            <label htmlFor="confirmPassword" className="text-sm font-semibold text-[#1d1e26] block mb-2">
              Confirm Password
            </label>
            <div className="relative">
              <Lock size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#4b4f52]" />
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="••••••••"
                required
                minLength={6}
                className="w-full pl-12 pr-5 py-4 border border-[#e5e7eb] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#eb3223] focus:border-transparent transition-all text-[#1d1e26] placeholder:text-[#4b4f52]/70"
              />
            </div>
          </div>

          <motion.button
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={isLoading}
            className="w-full py-4 bg-[#eb3223] hover:bg-[#b82625] text-white rounded-2xl font-semibold text-lg transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-lg shadow-[#eb3223]/30"
          >
            {isLoading ? (
              'Creating account...'
            ) : (
              <>
                Create Account
                <ArrowRight size={20} />
              </>
            )}
          </motion.button>
        </form>

        <p className="text-center text-[#4b4f52] mt-10 text-sm">
          Already have an account?{' '}
          <Link
            href="/auth/login"
            className="text-[#eb3223] hover:text-[#b82625] font-semibold transition-colors"
          >
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  );
}