import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { userService, orderService, plantService } from '../services/api';
import { FaUsers, FaBoxes, FaShoppingCart, FaDollarSign, FaCalendarAlt, FaTools } from 'react-icons/fa';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const response = await userService.getDashboardStats();
      setStats(response.data.stats);
    } catch (err) {
      console.error('Error fetching stats:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center py-12">Loading...</div>;

  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8 text-gray-800">Dashboard</h1>

        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Total Users</p>
                  <p className="text-3xl font-bold text-gray-800">{stats.totalUsers}</p>
                </div>
                <FaUsers className="text-4xl text-primary-400 opacity-50" />
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Total Plants</p>
                  <p className="text-3xl font-bold text-gray-800">{stats.totalPlants}</p>
                </div>
                <FaBoxes className="text-4xl text-green-400 opacity-50" />
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Total Services</p>
                  <p className="text-3xl font-bold text-gray-800">{stats.totalServices}</p>
                </div>
                <FaTools className="text-4xl text-purple-400 opacity-50" />
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Total Bookings</p>
                  <p className="text-3xl font-bold text-gray-800">{stats.totalBookings}</p>
                </div>
                <FaCalendarAlt className="text-4xl text-orange-400 opacity-50" />
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Total Orders</p>
                  <p className="text-3xl font-bold text-gray-800">{stats.totalOrders}</p>
                </div>
                <FaShoppingCart className="text-4xl text-blue-400 opacity-50" />
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Total Revenue</p>
                  <p className="text-3xl font-bold text-gray-800">${stats.revenue.toFixed(0)}</p>
                </div>
                <FaDollarSign className="text-4xl text-yellow-400 opacity-50" />
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Quick Actions</h2>
            <div className="space-y-3">
              <Link to="/admin/plants" className="block w-full bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition text-center">
                Manage Plants
              </Link>
              <Link to="/admin/plants?mode=add" className="block w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition text-center">
                Add New Plant
              </Link>
              <Link to="/admin/services" className="block w-full bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition text-center">
                Manage Services
              </Link>
              <Link to="/admin/services?mode=add" className="block w-full bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition text-center">
                Add New Service
              </Link>
              <Link to="/admin/bookings" className="block w-full bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition text-center">
                Manage Bookings
              </Link>
              <Link to="/admin/orders" className="block w-full bg-secondary-600 text-white px-4 py-2 rounded-lg hover:bg-secondary-700 transition text-center">
                View Orders
              </Link>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Order & Booking Statistics</h2>
            {stats && (
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Completed Orders:</span>
                  <span className="font-bold text-green-600">{stats.completedOrders}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Pending Orders:</span>
                  <span className="font-bold text-yellow-600">{stats.pendingOrders}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Completed Bookings:</span>
                  <span className="font-bold text-green-600">{stats.completedBookings}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Pending Bookings:</span>
                  <span className="font-bold text-yellow-600">{stats.pendingBookings}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Confirmed Bookings:</span>
                  <span className="font-bold text-blue-600">{stats.confirmedBookings}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default AdminDashboard;
