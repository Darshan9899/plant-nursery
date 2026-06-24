import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { plantService } from '../services/api';
import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import toast from 'react-hot-toast';

const ManagePlantsPage = () => {
  const location = useLocation();
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    plantName: '',
    category: 'Indoor Plants',
    price: '',
    stock: '',
    description: '',
    image: null
  });

  useEffect(() => {
    if (new URLSearchParams(location.search).get('mode') === 'add') {
      setShowForm(true);
    }
    fetchPlants();
  }, [location.search]);

  const fetchPlants = async () => {
    setLoading(true);
    try {
      const response = await plantService.getAllPlants({ limit: 100 });
      setPlants(response.data.plants);
    } catch (err) {
      toast.error('Error fetching plants');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await plantService.deletePlant(id);
        toast.success('Plant deleted');
        fetchPlants();
      } catch (err) {
        toast.error('Error deleting plant');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formDataToSend = new FormData();
      Object.keys(formData).forEach(key => {
        formDataToSend.append(key, formData[key]);
      });

      await plantService.createPlant(formDataToSend);
      toast.success('Plant created successfully');
      setFormData({
        plantName: '',
        category: 'Indoor Plants',
        price: '',
        stock: '',
        description: '',
        image: null
      });
      setShowForm(false);
      fetchPlants();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error creating plant');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">Manage Plants</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition flex items-center gap-2"
          >
            <FaPlus /> Add Plant
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Plant Name"
              value={formData.plantName}
              onChange={(e) => setFormData({ ...formData, plantName: e.target.value })}
              required
              className="border border-gray-300 rounded px-3 py-2"
            />
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="border border-gray-300 rounded px-3 py-2"
            >
              <option>Indoor Plants</option>
              <option>Outdoor Plants</option>
              <option>Flower Plants</option>
              <option>Medicinal Plants</option>
              <option>Bonsai Plants</option>
            </select>
            <input
              type="number"
              placeholder="Price"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              required
              className="border border-gray-300 rounded px-3 py-2"
            />
            <input
              type="number"
              placeholder="Stock"
              value={formData.stock}
              onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
              required
              className="border border-gray-300 rounded px-3 py-2"
            />
            <textarea
              placeholder="Description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
              className="border border-gray-300 rounded px-3 py-2 md:col-span-2"
            />
            <input
              type="file"
              onChange={(e) => setFormData({ ...formData, image: e.target.files[0] })}
              required
              className="border border-gray-300 rounded px-3 py-2 md:col-span-2"
            />
            <button
              type="submit"
              disabled={loading}
              className="md:col-span-2 bg-primary-600 text-white py-2 rounded-lg hover:bg-primary-700 transition disabled:bg-gray-400"
            >
              {loading ? 'Adding...' : 'Add Plant'}
            </button>
          </form>
        )}

        {loading && !showForm ? (
          <div className="text-center py-12">Loading...</div>
        ) : (
          <div className="bg-white rounded-lg shadow-md overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100 border-b">
                <tr>
                  <th className="px-4 py-3 text-left">Plant Name</th>
                  <th className="px-4 py-3 text-left">Category</th>
                  <th className="px-4 py-3 text-left">Price</th>
                  <th className="px-4 py-3 text-left">Stock</th>
                  <th className="px-4 py-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {plants.map(plant => (
                  <tr key={plant._id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3">{plant.plantName}</td>
                    <td className="px-4 py-3">{plant.category}</td>
                    <td className="px-4 py-3">${plant.price}</td>
                    <td className="px-4 py-3">{plant.stock}</td>
                    <td className="px-4 py-3 flex gap-2">
                      <button className="text-blue-600 hover:text-blue-800">
                        <FaEdit />
                      </button>
                      <button onClick={() => handleDelete(plant._id)} className="text-red-600 hover:text-red-800">
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default ManagePlantsPage;
