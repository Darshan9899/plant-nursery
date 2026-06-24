import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaLeaf, FaShoppingCart, FaUsers, FaAward, FaTruck } from 'react-icons/fa';
import { plantService } from '../services/api';
import PlantCard from '../components/PlantCard';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const HomePage = () => {
  const [featuredPlants, setFeaturedPlants] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchFeaturedPlants();
  }, []);

  const fetchFeaturedPlants = async () => {
    setLoading(true);
    try {
      const response = await plantService.getAllPlants({ limit: 8 });
      setFeaturedPlants(response.data.plants.slice(0, 8));
    } catch (err) {
      console.error('Error fetching plants:', err);
    } finally {
      setLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col md:flex-row items-center justify-between"
          >
            <div className="md:w-1/2 mb-8 md:mb-0">
              <h1 className="text-5xl font-bold mb-4">Welcome to Plant Nursery</h1>
              <p className="text-xl mb-8">Discover beautiful plants and transform your home into a green paradise</p>
              <div className="flex gap-4">
                <Link to="/plants" className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                  Shop Now
                </Link>
                <Link to="/about" className="border-2 border-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition">
                  Learn More
                </Link>
              </div>
            </div>
            <div className="md:w-1/2">
              <FaLeaf className="text-white text-9xl opacity-20" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Features Section */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="bg-gray-50 py-16"
      >
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: <FaLeaf />, title: 'Premium Plants', desc: 'High quality plants for every home' },
              { icon: <FaTruck />, title: 'Fast Delivery', desc: 'Quick and safe delivery to your door' },
              { icon: <FaUsers />, title: 'Expert Support', desc: 'Get care tips from our experts' },
              { icon: <FaAward />, title: 'Satisfaction', desc: '100% satisfaction guarantee' },
            ].map((feature, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition"
              >
                <div className="text-4xl text-primary-600 mb-4 flex justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Featured Plants Section */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Featured Plants</h2>
        
        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">Loading plants...</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredPlants.map(plant => (
                <PlantCard key={plant._id} plant={plant} />
              ))}
            </div>
            <div className="text-center mt-12">
              <Link to="/plants" className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition inline-block">
                View All Plants
              </Link>
            </div>
          </>
        )}
      </div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="bg-secondary-600 text-white py-16 mt-16"
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Green Your Space?</h2>
          <p className="text-lg mb-8">Join thousands of plant lovers and start your green journey today</p>
          <Link to="/plants" className="bg-white text-secondary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition inline-block">
            Start Shopping
          </Link>
        </div>
      </motion.div>

      <Footer />
    </>
  );
};

export default HomePage;
