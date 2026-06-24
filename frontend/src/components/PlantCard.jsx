import React from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { FaStar, FaShoppingCart, FaHeart } from 'react-icons/fa';
import toast from 'react-hot-toast';

const PlantCard = ({ plant, isWishlisted = false, onWishlistToggle }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(plant);
    toast.success('Added to cart!');
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
    >
      <div className="relative overflow-hidden bg-gray-100 h-64">
        <img src={plant.image} alt={plant.plantName} className="w-full h-full object-cover" />
        <button
          onClick={() => onWishlistToggle?.(plant._id)}
          className={`absolute top-3 right-3 p-2 rounded-full ${
            isWishlisted ? 'bg-red-500 text-white' : 'bg-white text-gray-600'
          } hover:bg-red-500 hover:text-white transition`}
        >
          <FaHeart />
        </button>
      </div>

      <div className="p-4">
        <Link to={`/plant/${plant._id}`} className="text-lg font-semibold text-gray-800 hover:text-primary-600">
          {plant.plantName}
        </Link>
        <p className="text-sm text-gray-500 mb-2">{plant.category}</p>

        <div className="flex items-center gap-1 mb-2">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <FaStar
                key={i}
                size={14}
                className={i < plant.ratings ? 'text-yellow-400' : 'text-gray-300'}
              />
            ))}
          </div>
          <span className="text-xs text-gray-600">({plant.numberOfReviews})</span>
        </div>

        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{plant.description}</p>

        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-primary-600">${plant.price}</span>
          <button
            onClick={handleAddToCart}
            disabled={plant.stock === 0}
            className="bg-primary-600 text-white p-2 rounded-lg hover:bg-primary-700 disabled:bg-gray-400 transition"
          >
            <FaShoppingCart />
          </button>
        </div>

        {plant.stock === 0 && (
          <p className="text-center text-red-500 text-sm mt-2 font-semibold">Out of Stock</p>
        )}
      </div>
    </motion.div>
  );
};

export default PlantCard;
