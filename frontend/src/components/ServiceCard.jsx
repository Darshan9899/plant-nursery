import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaClock, FaStar } from 'react-icons/fa';
import BookingModal from './BookingModal';

const ServiceCard = ({ service }) => {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  return (
    <>
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
      >
        <div className="relative overflow-hidden bg-gray-100 h-64">
          <img 
            src={service.image} 
            alt={service.serviceName} 
            className="w-full h-full object-cover" 
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/400x256?text=Service+Image';
            }}
          />
        </div>

        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">{service.serviceName}</h3>
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">{service.description}</p>

          <div className="flex items-center gap-2 mb-2">
            <FaClock className="text-gray-500" size={14} />
            <span className="text-sm text-gray-600">{service.duration}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-2xl font-bold text-primary-600">${service.price}</span>
            <button 
              onClick={() => setIsBookingModalOpen(true)}
              className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition"
            >
              Book Now
            </button>
          </div>
        </div>
      </motion.div>

      <BookingModal 
        service={service}
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
      />
    </>
  );
};

export default ServiceCard;