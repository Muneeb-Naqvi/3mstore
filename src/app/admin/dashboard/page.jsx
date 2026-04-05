'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Package, ShoppingCart, Users, TrendingUp, LogOut } from 'lucide-react';

export default function AdminDashboardPage() {
  const router = useRouter();
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalUsers: 0,
    totalRevenue: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      // Fetch products count and orders in parallel for faster loading
      const [productsRes, ordersRes] = await Promise.all([
        fetch('/api/products/count'),
        fetch('/api/orders?limit=100'), // Limit orders for faster response
      ]);

      const [productsData, ordersData] = await Promise.all([
        productsRes.json(),
        ordersRes.json(),
      ]);

      const totalProducts = productsData.count || 0;
      const totalOrders = ordersData.orders?.length || 0;
      const totalRevenue = ordersData.orders?.reduce((sum, order) => sum + (order.totalAmount || 0), 0) || 0;

      setStats({
        totalProducts,
        totalOrders,
        totalUsers: 0,
        totalRevenue,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminSession');
    router.push('/admin/login');
  };

  const statCards = [
    {
      title: 'Total Products',
      value: stats.totalProducts,
      icon: Package,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Total Orders',
      value: stats.totalOrders,
      icon: ShoppingCart,
      color: 'bg-green-500',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Total Revenue',
      value: `Rs. ${stats.totalRevenue.toLocaleString()}`,
      icon: TrendingUp,
      color: 'bg-purple-500',
      bgColor: 'bg-purple-50',
    },
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#1d1e26] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#4b4f52]">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-[#1d1e26]">Dashboard</h1>
          <p className="text-[#4b4f52] mt-2">Welcome to 3M Store Admin Panel</p>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 bg-[#eb3223] text-white rounded-lg hover:bg-[#b82625] transition-colors"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl border border-[#e5e7eb] p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[#4b4f52] text-sm font-medium">{stat.title}</p>
                  <p className="text-3xl font-bold text-[#1d1e26] mt-2">{stat.value}</p>
                </div>
                <div className={`${stat.bgColor} p-4 rounded-2xl`}>
                  <Icon size={28} className={`${stat.color.replace('bg-', 'text-')}`} />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-2xl border border-[#e5e7eb] p-6 shadow-sm">
        <h2 className="text-xl font-bold text-[#1d1e26] mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <a
            href="/admin/products"
            className="flex items-center gap-4 p-4 rounded-xl border border-[#e5e7eb] hover:border-[#eb3223] hover:bg-red-50 transition-all group"
          >
            <div className="p-3 bg-[#eb3223]/10 rounded-xl group-hover:bg-[#eb3223]/20 transition-colors">
              <Package size={24} className="text-[#eb3223]" />
            </div>
            <div>
              <h3 className="font-semibold text-[#1d1e26]">Manage Products</h3>
              <p className="text-sm text-[#4b4f52]">Add, edit, or delete products</p>
            </div>
          </a>
          <a
            href="/admin/orders"
            className="flex items-center gap-4 p-4 rounded-xl border border-[#e5e7eb] hover:border-[#eb3223] hover:bg-red-50 transition-all group"
          >
            <div className="p-3 bg-[#eb3223]/10 rounded-xl group-hover:bg-[#eb3223]/20 transition-colors">
              <ShoppingCart size={24} className="text-[#eb3223]" />
            </div>
            <div>
              <h3 className="font-semibold text-[#1d1e26]">View Orders</h3>
              <p className="text-sm text-[#4b4f52]">Check and manage customer orders</p>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}