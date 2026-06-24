import React, { useState, useEffect } from 'react';
import { plantService } from '../services/api';
import PlantCard from '../components/PlantCard';
import { FaSearch } from 'react-icons/fa';

const PlantsPage = () => {
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});

  const categories = [
    'Indoor Plants',
    'Outdoor Plants',
    'Flower Plants',
    'Medicinal Plants',
    'Bonsai Plants'
  ];

  useEffect(() => {
    fetchPlants();
  }, [search, category, page]);

  const fetchPlants = async () => {
    setLoading(true);
    try {
      const params = { page, limit: 12 };
      if (search) params.search = search;
      if (category) params.category = category;
      
      const response = await plantService.getAllPlants(params);
      setPlants(response.data.plants);
      setPagination(response.data.pagination);
    } catch (err) {
      console.error('Error fetching plants:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">Our Plants</h1>

      {/* Search and Filter */}
      <div className="mb-8 space-y-4">
        <div className="flex gap-2 bg-white p-3 rounded-lg shadow-md">
          <FaSearch className="text-gray-400 mt-3" />
          <input
            type="text"
            placeholder="Search plants..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="w-full outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => {
              setCategory('');
              setPage(1);
            }}
            className={`px-4 py-2 rounded-lg transition ${
              category === '' ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-800'
            }`}
          >
            All
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => {
                setCategory(cat);
                setPage(1);
              }}
              className={`px-4 py-2 rounded-lg transition ${
                category === cat ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Plants Grid */}
      {loading ? (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">Loading plants...</p>
        </div>
      ) : plants.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">No plants found</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {plants.map(plant => (
              <PlantCard key={plant._id} plant={plant} />
            ))}
          </div>

          {/* Pagination */}
          {pagination.totalPages > 1 && (
            <div className="flex justify-center gap-2">
              {[...Array(pagination.totalPages)].map((_, i) => (
                <button
                  key={i + 1}
                  onClick={() => setPage(i + 1)}
                  className={`px-3 py-2 rounded-lg transition ${
                    page === i + 1 ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-800'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default PlantsPage;
