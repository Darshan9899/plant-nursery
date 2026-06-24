import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { FaBars, FaTimes, FaShoppingCart, FaUser, FaSignOutAlt, FaLeaf } from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsOpen(false);
  };

  const handleNavigate = (path) => {
    navigate(path);
    setIsOpen(false);
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-primary-600">
            <FaLeaf /> Plant Nursery
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-gray-700 hover:text-primary-600 transition">Home</Link>
            <Link to="/plants" className="text-gray-700 hover:text-primary-600 transition">Plants</Link>
            <Link to="/services" className="text-gray-700 hover:text-primary-600 transition">Services</Link>
            <Link to="/about" className="text-gray-700 hover:text-primary-600 transition">About</Link>
          </div>

          {/* Right Side Actions */}
          <div className="hidden md:flex items-center gap-6">
            {isAuthenticated ? (
              <>
                <Link to="/cart" className="relative text-gray-700 hover:text-primary-600 transition">
                  <FaShoppingCart size={20} />
                  {cart.items.length > 0 && (
                    <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {cart.items.length}
                    </span>
                  )}
                </Link>
                <div className="relative group">
                  <button className="flex items-center gap-2 text-gray-700 hover:text-primary-600 transition">
                    <FaUser /> {user?.firstName}
                  </button>
                  <div className="absolute right-0 hidden group-hover:block bg-white shadow-lg rounded-lg mt-2 w-48">
                    {user?.role === 'super_admin' && (
                      <>
                        <Link to="/super-admin-dashboard" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                          Super Admin Dashboard
                        </Link>
                        <hr />
                      </>
                    )}
                    {user?.role === 'user_admin' && (
                      <>
                        <Link to="/admin-dashboard" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                          Admin Dashboard
                        </Link>
                        <hr />
                      </>
                    )}
                    <Link to="/profile" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                      Profile
                    </Link>
                    <Link to="/orders" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                      My Orders
                    </Link>
                    <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 flex items-center gap-2">
                      <FaSignOutAlt /> Logout
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-700 hover:text-primary-600 transition">Login</Link>
                <Link to="/register" className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition">
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 space-y-4">
            <Link to="/" className="block text-gray-700 hover:text-primary-600">Home</Link>
            <Link to="/plants" className="block text-gray-700 hover:text-primary-600">Plants</Link>
            <Link to="/services" className="block text-gray-700 hover:text-primary-600">Services</Link>
            <Link to="/about" className="block text-gray-700 hover:text-primary-600">About</Link>
            
            {isAuthenticated ? (
              <>
                <Link to="/cart" className="block text-gray-700 hover:text-primary-600">Cart</Link>
                <Link to="/profile" className="block text-gray-700 hover:text-primary-600">Profile</Link>
                <Link to="/orders" className="block text-gray-700 hover:text-primary-600">My Orders</Link>
                {user?.role === 'super_admin' && (
                  <Link to="/super-admin-dashboard" className="block text-gray-700 hover:text-primary-600">Admin</Link>
                )}
                {user?.role === 'user_admin' && (
                  <Link to="/admin-dashboard" className="block text-gray-700 hover:text-primary-600">Admin</Link>
                )}
                <button onClick={handleLogout} className="block w-full text-left text-gray-700 hover:text-primary-600">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="block text-gray-700 hover:text-primary-600">Login</Link>
                <Link to="/register" className="block bg-primary-600 text-white px-4 py-2 rounded-lg">Register</Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
