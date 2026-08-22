import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, ShoppingBag, DollarSign, Package, ArrowRight } from 'lucide-react';
import { Navbar, Footer, LoadingSpinner } from '../components';
import { orderService } from '../services';
import { DashboardStats } from '../types';
import { formatPrice } from '../utils/format';

const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const statsData = await orderService.getDashboardStats();
        setStats(statsData);
      } catch (error) {
        console.error('Error fetching dashboard stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="flex items-center justify-center py-20">
          <LoadingSpinner />
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-serif font-bold text-charcoal-900 mb-8">Admin Dashboard</h1>

        {stats && (
          <>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-white p-6 rounded-lg border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Total Sales</p>
                    <p className="text-2xl font-bold text-charcoal-900">{formatPrice(stats.totalSales)}</p>
                  </div>
                  <DollarSign className="w-8 h-8 text-gold-500" />
                </div>
              </div>
              <div className="bg-white p-6 rounded-lg border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Total Orders</p>
                    <p className="text-2xl font-bold text-charcoal-900">{stats.totalOrders}</p>
                  </div>
                  <ShoppingBag className="w-8 h-8 text-gold-500" />
                </div>
              </div>
              <div className="bg-white p-6 rounded-lg border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Total Customers</p>
                    <p className="text-2xl font-bold text-charcoal-900">{stats.totalCustomers}</p>
                  </div>
                  <Users className="w-8 h-8 text-gold-500" />
                </div>
              </div>
              <div className="bg-white p-6 rounded-lg border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Total Products</p>
                    <p className="text-2xl font-bold text-charcoal-900">{stats.totalProducts}</p>
                  </div>
                  <Package className="w-8 h-8 text-gold-500" />
                </div>
              </div>
            </div>

            {/* Recent Orders */}
            <div className="bg-white p-6 rounded-lg border border-gray-100 mb-8">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Recent Orders</h2>
                <Link to="/admin/orders" className="text-gold-600 hover:text-gold-700 flex items-center">
                  View All <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
              {stats.recentOrders.length === 0 ? (
                <p className="text-gray-500">No recent orders</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-2">Order ID</th>
                        <th className="text-left py-2">Date</th>
                        <th className="text-left py-2">Status</th>
                        <th className="text-right py-2">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stats.recentOrders.slice(0, 5).map((order) => (
                        <tr key={order._id} className="border-b">
                          <td className="py-3">{order._id.slice(-8)}</td>
                          <td className="py-3">{new Date(order.createdAt).toLocaleDateString()}</td>
                          <td className="py-3">
                            <span className={`px-2 py-1 rounded-full text-xs ${
                              order.orderStatus === 'delivered' ? 'bg-green-100 text-green-800' :
                              order.orderStatus === 'shipped' ? 'bg-blue-100 text-blue-800' :
                              'bg-yellow-100 text-yellow-800'
                            }`}>
                              {order.orderStatus}
                            </span>
                          </td>
                          <td className="py-3 text-right">{formatPrice(order.total)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link to="/admin/products" className="bg-white p-6 rounded-lg border border-gray-100 hover:border-gold-500 transition-colors">
                <Package className="w-8 h-8 text-gold-500 mb-2" />
                <h3 className="font-semibold mb-1">Manage Products</h3>
                <p className="text-sm text-gray-500">Add, edit, or remove products</p>
              </Link>
              <Link to="/admin/orders" className="bg-white p-6 rounded-lg border border-gray-100 hover:border-gold-500 transition-colors">
                <ShoppingBag className="w-8 h-8 text-gold-500 mb-2" />
                <h3 className="font-semibold mb-1">Manage Orders</h3>
                <p className="text-sm text-gray-500">View and update order status</p>
              </Link>
              <Link to="/admin/users" className="bg-white p-6 rounded-lg border border-gray-100 hover:border-gold-500 transition-colors">
                <Users className="w-8 h-8 text-gold-500 mb-2" />
                <h3 className="font-semibold mb-1">Manage Users</h3>
                <p className="text-sm text-gray-500">View customer accounts</p>
              </Link>
            </div>
          </>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default AdminDashboard;
