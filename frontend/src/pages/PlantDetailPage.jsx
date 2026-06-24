import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { plantService, reviewService } from '../services/api';
import { useCart } from '../context/CartContext';
import { FaStar, FaShoppingCart } from 'react-icons/fa';
import toast from 'react-hot-toast';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const PlantDetailPage = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [plant, setPlant] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetchPlant();
    fetchReviews();
  }, [id]);

  const fetchPlant = async () => {
    setLoading(true);
    try {
      const response = await plantService.getPlantById(id);
      setPlant(response.data.plant);
    } catch (err) {
      toast.error('Failed to load plant details');
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    try {
      const response = await reviewService.getPlantReviews(id, { limit: 10 });
      setReviews(response.data.reviews);
    } catch (err) {
      console.error('Error fetching reviews:', err);
    }
  };

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(plant);
    }
    toast.success(`Added ${quantity} plant(s) to cart!`);
  };

  if (loading) return <div className="text-center py-12">Loading...</div>;
  if (!plant) return <div className="text-center py-12">Plant not found</div>;

  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="flex justify-center">
            <img src={plant.image} alt={plant.plantName} className="max-w-full h-auto rounded-lg shadow-lg" />
          </div>

          <div>
            <p className="text-primary-600 font-semibold mb-2">{plant.category}</p>
            <h1 className="text-4xl font-bold mb-4 text-gray-800">{plant.plantName}</h1>

            <div className="flex items-center gap-2 mb-4">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <FaStar
                    key={i}
                    size={16}
                    className={i < plant.ratings ? 'text-yellow-400' : 'text-gray-300'}
                  />
                ))}
              </div>
              <span className="text-gray-600">({plant.numberOfReviews} reviews)</span>
            </div>

            <p className="text-3xl font-bold text-primary-600 mb-4">${plant.price}</p>

            <p className="text-gray-600 mb-6">{plant.description}</p>

            {plant.careInstructions && (
              <div className="bg-gray-50 p-4 rounded-lg mb-6">
                <h3 className="font-semibold text-gray-800 mb-3">Care Instructions:</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  {plant.careInstructions.watering && <li>💧 Watering: {plant.careInstructions.watering}</li>}
                  {plant.careInstructions.sunlight && <li>☀️ Sunlight: {plant.careInstructions.sunlight}</li>}
                  {plant.careInstructions.temperature && <li>🌡️ Temperature: {plant.careInstructions.temperature}</li>}
                  {plant.careInstructions.humidity && <li>💨 Humidity: {plant.careInstructions.humidity}</li>}
                </ul>
              </div>
            )}

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2 border border-gray-300 rounded-lg">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-2">-</button>
                <span className="px-6 py-2">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-2">+</button>
              </div>

              {plant.stock > 0 ? (
                <button
                  onClick={handleAddToCart}
                  className="flex items-center gap-2 bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700 transition font-semibold"
                >
                  <FaShoppingCart /> Add to Cart
                </button>
              ) : (
                <button disabled className="bg-gray-400 text-white px-8 py-3 rounded-lg cursor-not-allowed font-semibold">
                  Out of Stock
                </button>
              )}
            </div>

            <p className={`text-sm font-semibold ${plant.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {plant.stock > 0 ? `${plant.stock} in stock` : 'Out of stock'}
            </p>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="bg-gray-50 p-8 rounded-lg">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Reviews ({reviews.length})</h2>
          {reviews.length === 0 ? (
            <p className="text-gray-600">No reviews yet. Be the first to review!</p>
          ) : (
            <div className="space-y-4">
              {reviews.map(review => (
                <div key={review._id} className="bg-white p-4 rounded-lg shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="font-semibold text-gray-800">{review.user.firstName} {review.user.lastName}</p>
                      <div className="flex gap-1 mt-1">
                        {[...Array(5)].map((_, i) => (
                          <FaStar
                            key={i}
                            size={14}
                            className={i < review.rating ? 'text-yellow-400' : 'text-gray-300'}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <h4 className="font-semibold text-gray-800 mb-1">{review.title}</h4>
                  <p className="text-gray-600 text-sm">{review.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default PlantDetailPage;
