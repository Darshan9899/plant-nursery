import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { serviceService } from '../services/api';
import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import toast from 'react-hot-toast';

const ManageServicesPage = () => {
  const location = useLocation();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    serviceName: 'Gardening',
    description: '',
    price: '',
    duration: '1 hour',
    image: null
  });

  useEffect(() => {
    if (new URLSearchParams(location.search).get('mode') === 'add') {
      setShowForm(true);
    }
    fetchServices();
  }, [location.search]);

  const fetchServices = async () => {
    setLoading(true);
    try {
      const response = await serviceService.getAllServices();
      setServices(response.data.services || response.data);
    } catch (err) {
      toast.error('Error fetching services');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await serviceService.deleteService(id);
        toast.success('Service deleted');
        fetchServices();
      } catch (err) {
        toast.error('Error deleting service');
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

      await serviceService.createService(formDataToSend);
      toast.success('Service created successfully');
      setFormData({
        serviceName: 'Gardening',
        description: '',
        price: '',
        duration: '1 hour',
        image: null
      });
      setShowForm(false);
      fetchServices();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error creating service');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">Manage Services</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition flex items-center gap-2"
          >
            <FaPlus /> Add Service
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            <select
              value={formData.serviceName}
              onChange={(e) => setFormData({ ...formData, serviceName: e.target.value })}
              required
              className="border border-gray-300 rounded px-3 py-2"
            >
              <option>Gardening</option>
              <option>Landscaping</option>
              <option>Plant Maintenance</option>
              <option>Pot Decoration</option>
              <option>Home Delivery</option>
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
              type="text"
              placeholder="Duration"
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
              required
              className="border border-gray-300 rounded px-3 py-2"
            />
            <input
              type="file"
              onChange={(e) => setFormData({ ...formData, image: e.target.files[0] })}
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
            <button
              type="submit"
              disabled={loading}
              className="md:col-span-2 bg-primary-600 text-white py-2 rounded-lg hover:bg-primary-700 transition disabled:bg-gray-400"
            >
              {loading ? 'Adding...' : 'Add Service'}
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
                  <th className="px-4 py-3 text-left">Service Name</th>
                  <th className="px-4 py-3 text-left">Description</th>
                  <th className="px-4 py-3 text-left">Price</th>
                  <th className="px-4 py-3 text-left">Duration</th>
                  <th className="px-4 py-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {services.map(service => (
                  <tr key={service._id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3">{service.serviceName}</td>
                    <td className="px-4 py-3">{service.description.substring(0, 50)}...</td>
                    <td className="px-4 py-3">${service.price}</td>
                    <td className="px-4 py-3">{service.duration}</td>
                    <td className="px-4 py-3 flex gap-2">
                      <button className="text-blue-600 hover:text-blue-800">
                        <FaEdit />
                      </button>
                      <button onClick={() => handleDelete(service._id)} className="text-red-600 hover:text-red-800">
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

export default ManageServicesPage;