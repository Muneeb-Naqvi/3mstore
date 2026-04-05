'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit, Trash2, X, Upload, Search, Clock, Tag, Percent, Calendar, Timer, Zap } from 'lucide-react';
import Image from 'next/image';
import Swal from 'sweetalert2';

export default function AdminDealsPage() {
  const [deals, setDeals] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingDeal, setEditingDeal] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    discountPercentage: '',
    originalPrice: '',
    salePrice: '',
    productName: '',
    image: '',
    startDate: '',
    endDate: '',
    isActive: true,
    priority: 0,
    badge: 'hot',
    maxQuantity: '',
  });
  const [imagePreview, setImagePreview] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchDeals();
  }, []);

  const fetchDeals = async () => {
    try {
      const res = await fetch('/api/deals?limit=1000');
      const data = await res.json();
      setDeals(data.deals || []);
    } catch (error) {
      console.error('Error fetching deals:', error);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to fetch deals',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        Swal.fire({
          icon: 'error',
          title: 'File Too Large',
          text: 'Image size should be less than 5MB',
        });
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setFormData((prev) => ({ ...prev, image: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const openAddModal = () => {
    setEditingDeal(null);
    setFormData({
      title: '',
      description: '',
      discountPercentage: '',
      originalPrice: '',
      salePrice: '',
      productName: '',
      image: '',
      startDate: '',
      endDate: '',
      isActive: true,
      priority: 0,
      badge: 'hot',
      maxQuantity: '',
    });
    setImagePreview('');
    setShowModal(true);
  };

  const openEditModal = (deal) => {
    setEditingDeal(deal);
    const startDate = new Date(deal.startDate).toISOString().slice(0, 16);
    const endDate = new Date(deal.endDate).toISOString().slice(0, 16);

    setFormData({
      title: deal.title,
      description: deal.description,
      discountPercentage: deal.discountPercentage.toString(),
      originalPrice: deal.originalPrice.toString(),
      salePrice: deal.salePrice.toString(),
      productName: deal.productName || '',
      image: deal.image || '',
      startDate: startDate,
      endDate: endDate,
      isActive: deal.isActive,
      priority: deal.priority || 0,
      badge: deal.badge || 'hot',
      maxQuantity: deal.maxQuantity?.toString() || '',
    });
    setImagePreview(deal.image || '');
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const dealData = {
        title: formData.title,
        description: formData.description,
        discountPercentage: parseFloat(formData.discountPercentage),
        originalPrice: parseFloat(formData.originalPrice),
        salePrice: parseFloat(formData.salePrice),
        productName: formData.productName,
        image: formData.image,
        startDate: new Date(formData.startDate).toISOString(),
        endDate: new Date(formData.endDate).toISOString(),
        isActive: formData.isActive,
        priority: parseInt(formData.priority) || 0,
        badge: formData.badge,
        maxQuantity: formData.maxQuantity ? parseInt(formData.maxQuantity) : null,
      };

      let res;
      if (editingDeal) {
        res = await fetch(`/api/deals/${editingDeal._id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(dealData),
        });
      } else {
        res = await fetch('/api/deals', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(dealData),
        });
      }

      if (res.ok) {
        await Swal.fire({
          icon: 'success',
          title: editingDeal ? 'Deal Updated!' : 'Deal Created!',
          text: editingDeal ? 'Deal has been updated successfully' : 'Deal has been created successfully',
          timer: 1500,
          showConfirmButton: false,
        });
        setShowModal(false);
        fetchDeals();
      } else {
        const data = await res.json();
        throw new Error(data.error || 'Failed to save deal');
      }
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: error.message,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (deal) => {
    const result = await Swal.fire({
      title: 'Delete Deal?',
      text: `Are you sure you want to delete "${deal.title}"?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#eb3223',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, delete it!',
    });

    if (result.isConfirmed) {
      try {
        const res = await fetch(`/api/deals/${deal._id}`, {
          method: 'DELETE',
        });

        if (res.ok) {
          await Swal.fire({
            icon: 'success',
            title: 'Deleted!',
            text: 'Deal has been deleted successfully',
            timer: 1500,
            showConfirmButton: false,
          });
          fetchDeals();
        } else {
          throw new Error('Failed to delete deal');
        }
      } catch (error) {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: error.message,
        });
      }
    }
  };

  const getTimeRemaining = (endDate) => {
    const now = new Date();
    const end = new Date(endDate);
    const diff = end - now;

    if (diff <= 0) return { expired: true, text: 'Expired' };

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    if (days > 0) return { expired: false, text: `${days}d ${hours}h left` };
    if (hours > 0) return { expired: false, text: `${hours}h ${minutes}m left` };
    return { expired: false, text: `${minutes}m left` };
  };

  const getDealStatus = (deal) => {
    const now = new Date();
    const start = new Date(deal.startDate);
    const end = new Date(deal.endDate);

    if (!deal.isActive) return { status: 'inactive', color: 'bg-gray-100 text-gray-600', text: 'Inactive' };
    if (now < start) return { status: 'upcoming', color: 'bg-blue-100 text-blue-600', text: 'Upcoming' };
    if (now > end) return { status: 'expired', color: 'bg-red-100 text-red-600', text: 'Expired' };
    return { status: 'active', color: 'bg-green-100 text-green-600', text: 'Active' };
  };

  const filteredDeals = deals.filter((deal) =>
    deal.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    deal.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#1d1e26] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#4b4f52]">Loading deals...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[#1d1e26]">Deals & Sales</h1>
          <p className="text-[#4b4f52] mt-2">Manage your store deals and promotions</p>
        </div>
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 px-6 py-3 bg-[#eb3223] hover:bg-[#b82625] text-white rounded-xl font-semibold transition-colors shadow-lg shadow-[#eb3223]/30"
        >
          <Plus size={20} />
          Create Deal
        </button>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative">
          <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#4b4f52]" />
          <input
            type="text"
            placeholder="Search deals..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-5 py-3 border border-[#e5e7eb] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#eb3223] focus:border-transparent transition-all text-[#1d1e26] placeholder:text-[#4b4f52]/70"
          />
        </div>
      </div>

      {/* Deals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDeals.map((deal) => {
          const timeRemaining = getTimeRemaining(deal.endDate);
          const dealStatus = getDealStatus(deal);

          return (
            <motion.div
              key={deal._id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl border border-[#e5e7eb] overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="relative h-48 bg-gray-100">
                {deal.image ? (
                  <Image
                    src={deal.image}
                    alt={deal.title}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-400">
                    No Image
                  </div>
                )}
                {/* Badge */}
                {deal.badge && (
                  <div className="absolute top-3 left-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                      deal.badge === 'hot' ? 'bg-red-500 text-white' :
                      deal.badge === 'new' ? 'bg-blue-500 text-white' :
                      deal.badge === 'limited' ? 'bg-orange-500 text-white' :
                      deal.badge === 'flash' ? 'bg-yellow-500 text-black' :
                      deal.badge === 'bestseller' ? 'bg-purple-500 text-white' :
                      'bg-gray-500 text-white'
                    }`}>
                      {deal.badge === 'flash' && <Zap size={12} className="inline mr-1" />}
                      {deal.badge}
                    </span>
                  </div>
                )}
                {/* Status Badge */}
                <div className="absolute top-3 right-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${dealStatus.color}`}>
                    {dealStatus.text}
                  </span>
                </div>
              </div>

              <div className="p-4">
                <h3 className="font-semibold text-[#1d1e26] text-lg mb-1">{deal.title}</h3>
                <p className="text-[#4b4f52] text-sm mb-3 line-clamp-2">{deal.description}</p>

                {/* Product Name */}
                {deal.productName && (
                  <div className="mb-3">
                    <span className="text-xs font-semibold text-[#4b4f52]">Product: </span>
                    <span className="text-sm text-[#1d1e26]">{deal.productName}</span>
                  </div>
                )}

                {/* Price Section */}
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-[#eb3223] font-bold text-xl">Rs. {deal.salePrice.toLocaleString()}</span>
                  <span className="text-gray-400 line-through text-sm">Rs. {deal.originalPrice.toLocaleString()}</span>
                  <span className="bg-green-100 text-green-600 px-2 py-0.5 rounded text-xs font-semibold">
                    {deal.discountPercentage}% OFF
                  </span>
                </div>

                {/* Timer */}
                <div className="flex items-center gap-2 mb-3 text-sm">
                  <Clock size={16} className="text-[#eb3223]" />
                  <span className={timeRemaining.expired ? 'text-red-500 font-semibold' : 'text-[#4b4f52]'}>
                    {timeRemaining.text}
                  </span>
                </div>

                {/* Dates */}
                <div className="text-xs text-[#4b4f52] mb-4 space-y-1">
                  <div className="flex items-center gap-2">
                    <Calendar size={12} />
                    <span>Start: {new Date(deal.startDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={12} />
                    <span>End: {new Date(deal.endDate).toLocaleDateString()}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <button
                    onClick={() => openEditModal(deal)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-xl font-medium transition-colors"
                  >
                    <Edit size={16} />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(deal)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl font-medium transition-colors"
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {filteredDeals.length === 0 && (
        <div className="text-center py-12">
          <Tag size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-[#4b4f52]">No deals found</p>
          <button
            onClick={openAddModal}
            className="mt-4 text-[#eb3223] hover:underline font-medium"
          >
            Create your first deal
          </button>
        </div>
      )}

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between p-6 border-b border-[#e5e7eb]">
                <h2 className="text-2xl font-bold text-[#1d1e26]">
                  {editingDeal ? 'Edit Deal' : 'Create New Deal'}
                </h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                {/* Image Upload */}
                <div>
                  <label className="text-sm font-semibold text-[#1d1e26] block mb-2">
                    Deal Image
                  </label>
                  <div className="border-2 border-dashed border-[#e5e7eb] rounded-2xl p-6 text-center hover:border-[#eb3223] transition-colors">
                    {imagePreview ? (
                      <div className="relative">
                        <Image
                          src={imagePreview}
                          alt="Preview"
                          width={200}
                          height={200}
                          className="mx-auto rounded-xl object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            setImagePreview('');
                            setFormData((prev) => ({ ...prev, image: '' }));
                          }}
                          className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ) : (
                      <label className="cursor-pointer">
                        <Upload size={40} className="mx-auto text-[#4b4f52] mb-2" />
                        <p className="text-[#4b4f52]">Click to upload image</p>
                        <p className="text-xs text-[#4b4f52]/70 mt-1">Max 5MB</p>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageChange}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>
                </div>

                {/* Product Name */}
                <div>
                  <label htmlFor="productName" className="text-sm font-semibold text-[#1d1e26] block mb-2">
                    Product Name
                  </label>
                  <input
                    id="productName"
                    name="productName"
                    type="text"
                    value={formData.productName}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter product name (e.g., Premium Smartwatch)"
                    className="w-full px-4 py-3 border border-[#e5e7eb] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#eb3223] focus:border-transparent transition-all text-[#1d1e26]"
                  />
                </div>

                {/* Title */}
                <div>
                  <label htmlFor="title" className="text-sm font-semibold text-[#1d1e26] block mb-2">
                    Deal Title
                  </label>
                  <input
                    id="title"
                    name="title"
                    type="text"
                    value={formData.title}
                    onChange={handleInputChange}
                    required
                    placeholder="e.g., Flash Sale - 50% Off!"
                    className="w-full px-4 py-3 border border-[#e5e7eb] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#eb3223] focus:border-transparent transition-all text-[#1d1e26]"
                  />
                </div>

                {/* Description */}
                <div>
                  <label htmlFor="description" className="text-sm font-semibold text-[#1d1e26] block mb-2">
                    Description
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    required
                    rows={3}
                    placeholder="Describe your deal..."
                    className="w-full px-4 py-3 border border-[#e5e7eb] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#eb3223] focus:border-transparent transition-all text-[#1d1e26] resize-none"
                  />
                </div>

                {/* Price Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="originalPrice" className="text-sm font-semibold text-[#1d1e26] block mb-2">
                      Original Price (Rs.)
                    </label>
                    <input
                      id="originalPrice"
                      name="originalPrice"
                      type="number"
                      value={formData.originalPrice}
                      onChange={handleInputChange}
                      required
                      min="0"
                      step="0.01"
                      className="w-full px-4 py-3 border border-[#e5e7eb] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#eb3223] focus:border-transparent transition-all text-[#1d1e26]"
                    />
                  </div>
                  <div>
                    <label htmlFor="salePrice" className="text-sm font-semibold text-[#1d1e26] block mb-2">
                      Sale Price (Rs.)
                    </label>
                    <input
                      id="salePrice"
                      name="salePrice"
                      type="number"
                      value={formData.salePrice}
                      onChange={handleInputChange}
                      required
                      min="0"
                      step="0.01"
                      className="w-full px-4 py-3 border border-[#e5e7eb] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#eb3223] focus:border-transparent transition-all text-[#1d1e26]"
                    />
                  </div>
                  <div>
                    <label htmlFor="discountPercentage" className="text-sm font-semibold text-[#1d1e26] block mb-2">
                      Discount (%)
                    </label>
                    <input
                      id="discountPercentage"
                      name="discountPercentage"
                      type="number"
                      value={formData.discountPercentage}
                      onChange={handleInputChange}
                      required
                      min="0"
                      max="100"
                      className="w-full px-4 py-3 border border-[#e5e7eb] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#eb3223] focus:border-transparent transition-all text-[#1d1e26]"
                    />
                  </div>
                </div>

                {/* Date Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="startDate" className="text-sm font-semibold text-[#1d1e26] block mb-2">
                      Start Date & Time
                    </label>
                    <input
                      id="startDate"
                      name="startDate"
                      type="datetime-local"
                      value={formData.startDate}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-[#e5e7eb] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#eb3223] focus:border-transparent transition-all text-[#1d1e26]"
                    />
                  </div>
                  <div>
                    <label htmlFor="endDate" className="text-sm font-semibold text-[#1d1e26] block mb-2">
                      End Date & Time
                    </label>
                    <input
                      id="endDate"
                      name="endDate"
                      type="datetime-local"
                      value={formData.endDate}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-[#e5e7eb] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#eb3223] focus:border-transparent transition-all text-[#1d1e26]"
                    />
                  </div>
                </div>

                {/* Additional Options */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="badge" className="text-sm font-semibold text-[#1d1e26] block mb-2">
                      Badge
                    </label>
                    <select
                      id="badge"
                      name="badge"
                      value={formData.badge}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-[#e5e7eb] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#eb3223] focus:border-transparent transition-all text-[#1d1e26]"
                    >
                      <option value="hot">🔥 Hot</option>
                      <option value="new">✨ New</option>
                      <option value="limited">⏰ Limited</option>
                      <option value="flash">⚡ Flash</option>
                      <option value="bestseller">🏆 Bestseller</option>
                      <option value="">No Badge</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="priority" className="text-sm font-semibold text-[#1d1e26] block mb-2">
                      Priority (Higher = First)
                    </label>
                    <input
                      id="priority"
                      name="priority"
                      type="number"
                      value={formData.priority}
                      onChange={handleInputChange}
                      min="0"
                      className="w-full px-4 py-3 border border-[#e5e7eb] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#eb3223] focus:border-transparent transition-all text-[#1d1e26]"
                    />
                  </div>
                  <div>
                    <label htmlFor="maxQuantity" className="text-sm font-semibold text-[#1d1e26] block mb-2">
                      Max Quantity (Optional)
                    </label>
                    <input
                      id="maxQuantity"
                      name="maxQuantity"
                      type="number"
                      value={formData.maxQuantity}
                      onChange={handleInputChange}
                      min="0"
                      placeholder="Unlimited"
                      className="w-full px-4 py-3 border border-[#e5e7eb] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#eb3223] focus:border-transparent transition-all text-[#1d1e26]"
                    />
                  </div>
                </div>

                {/* Active Toggle */}
                <div className="flex items-center gap-3">
                  <input
                    id="isActive"
                    name="isActive"
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={handleInputChange}
                    className="w-5 h-5 rounded border-[#e5e7eb] text-[#eb3223] focus:ring-[#eb3223]"
                  />
                  <label htmlFor="isActive" className="text-sm font-semibold text-[#1d1e26]">
                    Deal is Active
                  </label>
                </div>

                {/* Submit Button */}
                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 px-6 py-3 border border-[#e5e7eb] text-[#4b4f52] rounded-xl font-semibold hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 px-6 py-3 bg-[#eb3223] hover:bg-[#b82625] text-white rounded-xl font-semibold transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Saving...
                      </>
                    ) : (
                      editingDeal ? 'Update Deal' : 'Create Deal'
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
