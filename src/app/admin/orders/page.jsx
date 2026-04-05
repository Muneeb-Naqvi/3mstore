'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Package, User, MapPin, Phone, Mail, Calendar, DollarSign, Edit, Save, X } from 'lucide-react';
import Swal from 'sweetalert2';

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingOrder, setEditingOrder] = useState(null);
  const [editData, setEditData] = useState({
    orderStatus: '',
    trackingNumber: '',
    notes: '',
  });

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await fetch('/api/orders');
      const data = await res.json();
      setOrders(data.orders || []);
    } catch (error) {
      console.error('Error fetching orders:', error);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to fetch orders',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'processing':
        return 'bg-blue-100 text-blue-800';
      case 'shipped':
        return 'bg-purple-100 text-purple-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleEdit = (order) => {
    setEditingOrder(order._id);
    setEditData({
      orderStatus: order.orderStatus || 'pending',
      trackingNumber: order.trackingNumber || '',
      notes: order.notes || '',
    });
  };

  const handleCancelEdit = () => {
    setEditingOrder(null);
    setEditData({
      orderStatus: '',
      trackingNumber: '',
      notes: '',
    });
  };

  const handleSaveEdit = async (orderId) => {
    try {
      const response = await fetch('/api/orders', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId,
          orderStatus: editData.orderStatus,
          trackingNumber: editData.trackingNumber,
          notes: editData.notes,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        Swal.fire({
          icon: 'success',
          title: 'Order Updated',
          text: 'Order has been updated successfully. Email notification sent to customer.',
          timer: 2000,
          showConfirmButton: false,
        });
        fetchOrders(); // Refresh orders
        handleCancelEdit();
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Update Failed',
          text: data.error || 'Failed to update order',
        });
      }
    } catch (error) {
      console.error('Error updating order:', error);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'An error occurred while updating the order',
      });
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#1d1e26] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#4b4f52]">Loading orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#1d1e26]">Orders</h1>
        <p className="text-[#4b4f52] mt-2">Manage customer orders</p>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl border border-[#e5e7eb]">
          <Package size={48} className="mx-auto text-[#4b4f52] mb-4" />
          <p className="text-[#4b4f52]">No orders yet</p>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order, index) => (
            <motion.div
              key={order._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl border border-[#e5e7eb] overflow-hidden shadow-sm"
            >
              <div className="p-6 border-b border-[#e5e7eb]">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h3 className="font-semibold text-[#1d1e26] text-lg">
                      Order #{order.orderNumber || order._id?.slice(-8).toUpperCase()}
                    </h3>
                    <div className="flex items-center gap-2 text-[#4b4f52] text-sm mt-1">
                      <Calendar size={14} />
                      {new Date(order.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.orderStatus)}`}>
                      {order.orderStatus?.charAt(0).toUpperCase() + order.orderStatus?.slice(1) || 'Pending'}
                    </span>
                    {editingOrder !== order._id && (
                      <button
                        onClick={() => handleEdit(order)}
                        className="p-2 text-[#4b4f52] hover:text-[#eb3223] hover:bg-[#f8f9fa] rounded-lg transition-colors"
                      >
                        <Edit size={18} />
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Customer Info */}
                  <div>
                    <h4 className="font-semibold text-[#1d1e26] mb-3 flex items-center gap-2">
                      <User size={18} />
                      Customer Information
                    </h4>
                    <div className="space-y-2 text-sm">
                      <p className="flex items-center gap-2 text-[#4b4f52]">
                        <User size={14} />
                        {order.shippingAddress?.fullName || 'N/A'}
                      </p>
                      <p className="flex items-center gap-2 text-[#4b4f52]">
                        <Mail size={14} />
                        {order.shippingAddress?.email || 'N/A'}
                      </p>
                      <p className="flex items-center gap-2 text-[#4b4f52]">
                        <Phone size={14} />
                        {order.shippingAddress?.phone || 'N/A'}
                      </p>
                      <p className="flex items-center gap-2 text-[#4b4f52]">
                        <MapPin size={14} />
                        {order.shippingAddress ? 
                          `${order.shippingAddress.street}, ${order.shippingAddress.city}, ${order.shippingAddress.state} ${order.shippingAddress.zipCode}, ${order.shippingAddress.country}` 
                          : 'N/A'}
                      </p>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div>
                    <h4 className="font-semibold text-[#1d1e26] mb-3 flex items-center gap-2">
                      <Package size={18} />
                      Order Items
                    </h4>
                    <div className="space-y-2">
                      {order.items?.map((item, idx) => (
                        <div key={idx} className="flex justify-between text-sm">
                          <span className="text-[#4b4f52]">
                            {item.name} x {item.quantity}
                          </span>
                          <span className="text-[#1d1e26] font-medium">
                            Rs. {(item.price * item.quantity).toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Edit Form */}
                {editingOrder === order._id && (
                  <div className="mt-6 pt-6 border-t border-[#e5e7eb]">
                    <h4 className="font-semibold text-[#1d1e26] mb-4">Update Order</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-[#4b4f52] mb-2">Order Status</label>
                        <select
                          value={editData.orderStatus}
                          onChange={(e) => setEditData({ ...editData, orderStatus: e.target.value })}
                          className="w-full px-4 py-2 border border-[#e5e7eb] rounded-lg focus:outline-none focus:border-[#eb3223]"
                        >
                          <option value="pending">Pending</option>
                          <option value="processing">Processing</option>
                          <option value="shipped">Shipped</option>
                          <option value="delivered">Delivered</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#4b4f52] mb-2">Tracking Number</label>
                        <input
                          type="text"
                          value={editData.trackingNumber}
                          onChange={(e) => setEditData({ ...editData, trackingNumber: e.target.value })}
                          placeholder="Enter tracking number"
                          className="w-full px-4 py-2 border border-[#e5e7eb] rounded-lg focus:outline-none focus:border-[#eb3223]"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#4b4f52] mb-2">Notes</label>
                        <input
                          type="text"
                          value={editData.notes}
                          onChange={(e) => setEditData({ ...editData, notes: e.target.value })}
                          placeholder="Add notes"
                          className="w-full px-4 py-2 border border-[#e5e7eb] rounded-lg focus:outline-none focus:border-[#eb3223]"
                        />
                      </div>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <button
                        onClick={() => handleSaveEdit(order._id)}
                        className="flex items-center gap-2 px-4 py-2 bg-[#eb3223] text-white rounded-lg hover:bg-[#b82625] transition-colors"
                      >
                        <Save size={16} />
                        Save Changes
                      </button>
                      <button
                        onClick={handleCancelEdit}
                        className="flex items-center gap-2 px-4 py-2 bg-[#4b4f52] text-white rounded-lg hover:bg-[#3a3d40] transition-colors"
                      >
                        <X size={16} />
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                {/* Total */}
                <div className="mt-6 pt-6 border-t border-[#e5e7eb] flex justify-between items-center">
                  <span className="text-[#4b4f52] font-medium">Total Amount</span>
                  <span className="text-2xl font-bold text-[#eb3223] flex items-center gap-2">
                    <DollarSign size={20} />
                    Rs. {order.totalAmount?.toLocaleString() || '0'}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
