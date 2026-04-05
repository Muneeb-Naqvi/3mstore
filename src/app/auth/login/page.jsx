'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import Swal from 'sweetalert2';

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        await Swal.fire({
          icon: 'error',
          title: 'Login Failed',
          text: result.error,
        });
      } else {
        await Swal.fire({
          icon: 'success',
          title: 'Welcome!',
          text: 'Login successful',
          timer: 1500,
          showConfirmButton: false,
        });
        router.push('/');
      }
    } catch (err) {
      await Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'An error occurred. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    try {
      await signIn('google', { redirect: true, redirectUrl: '/' });
    } catch (err) {
      setError('Google sign-in failed. Please try again.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#1d1e26] flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-[#eef2f3] rounded-2xl border border-[#4b4f52]/20 p-8 shadow-xl"
      >
        <h1 className="text-3xl font-serif font-bold text-[#1d1e26] text-center mb-2">
          Welcome Back
        </h1>
        <p className="text-center text-[#4b4f52] mb-8">
          Sign in to your 3M Store account
        </p>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-[#b82625]/10 border border-[#b82625]/30 rounded-xl text-[#b82625] text-sm"
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5 mb-6">
          <div>
            <label htmlFor="email" className="text-sm font-semibold text-[#1d1e26] block mb-2">
              Email
            </label>
            <div className="relative">
              <Mail size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#4b4f52]" />
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="w-full pl-10 pr-4 py-3 border border-[#4b4f52]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#eb3223] bg-white text-[#1d1e26] placeholder:text-[#4b4f52]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="text-sm font-semibold text-[#1d1e26] block mb-2">
              Password
            </label>
            <div className="relative">
              <Lock size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#4b4f52]" />
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full pl-10 pr-4 py-3 border border-[#4b4f52]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#eb3223] bg-white text-[#1d1e26] placeholder:text-[#4b4f52]"
              />
            </div>
          </div>

          <motion.button
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 bg-[#eb3223] hover:bg-[#b82625] text-white rounded-xl font-semibold transition-all disabled:opacity-70 flex items-center justify-center gap-2"
          >
            {isLoading ? 'Signing in...' : (
              <>
                Sign In <ArrowRight size={18} />
              </>
            )}
          </motion.button>
        </form>

        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[#4b4f52]/20" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-[#eef2f3] text-[#4b4f52]">Or continue with</span>
          </div>
        </div>

        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={handleGoogleSignIn}
          disabled={isLoading}
          className="w-full py-3.5 border border-[#4b4f52]/30 bg-white hover:bg-[#f8f9fa] rounded-xl font-semibold transition-all disabled:opacity-70 flex items-center justify-center gap-2 text-[#1d1e26]"
        >
          Continue with Google
        </motion.button>

        <p className="text-center text-[#4b4f52] mt-8">
          Don&apos;t have an account?{' '}
          <Link href="/auth/signup" className="text-[#eb3223] hover:text-[#b82625] font-semibold transition-colors">
            Sign up
          </Link>
        </p>
      </motion.div>
    </div>
  );
}