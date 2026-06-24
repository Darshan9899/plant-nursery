import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-primary-400">Plant Nursery</h3>
            <p className="text-gray-400 mb-4">Your trusted online plant shop</p>
            <div className="flex gap-4">
              <a href="#" className="text-primary-400 hover:text-primary-300 transition">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="text-primary-400 hover:text-primary-300 transition">
                <FaTwitter size={20} />
              </a>
              <a href="#" className="text-primary-400 hover:text-primary-300 transition">
                <FaInstagram size={20} />
              </a>
              <a href="#" className="text-primary-400 hover:text-primary-300 transition">
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/" className="hover:text-primary-400 transition">Home</Link></li>
              <li><Link to="/plants" className="hover:text-primary-400 transition">Plants</Link></li>
              <li><Link to="/services" className="hover:text-primary-400 transition">Services</Link></li>
              <li><Link to="/about" className="hover:text-primary-400 transition">About</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Categories</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/plants?category=Indoor Plants" className="hover:text-primary-400 transition">Indoor Plants</Link></li>
              <li><Link to="/plants?category=Outdoor Plants" className="hover:text-primary-400 transition">Outdoor Plants</Link></li>
              <li><Link to="/plants?category=Flower Plants" className="hover:text-primary-400 transition">Flower Plants</Link></li>
              <li><Link to="/plants?category=Medicinal Plants" className="hover:text-primary-400 transition">Medicinal Plants</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <div className="space-y-3 text-gray-400">
              <div className="flex items-center gap-2">
                <FaPhone className="text-primary-400" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2">
                <FaEnvelope className="text-primary-400" />
                <span>info@plantnursery.com</span>
              </div>
              <div className="flex items-start gap-2">
                <FaMapMarkerAlt className="text-primary-400 mt-1" />
                <span>123 Garden Street, Plant City, PC 12345</span>
              </div>
            </div>
          </div>
        </div>

        <hr className="border-gray-700 mb-6" />

        <div className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
          <p>&copy; 2024 Plant Nursery Management System. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link to="/privacy" className="hover:text-primary-400 transition">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-primary-400 transition">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
