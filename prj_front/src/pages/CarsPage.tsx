import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { SlidersHorizontal, X, Grid3X3, List } from 'lucide-react';
import axios from 'axios';
import FilterSidebar from '../components/ui/FilterSidebar';

const CarsPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [cars, setCars] = useState([]);
  const [filteredCars, setFilteredCars] = useState([]);
  const [activeFilters, setActiveFilters] = useState({
    category: [],
    priceRange: [0, 1500],
    features: [],
    transmission: []
  });
  const [sortBy, setSortBy] = useState('default');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [loading, setLoading] = useState(true);

  // Fetch cars from API
  useEffect(() => {
    const fetchCars = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:8000/api/voitures/');
        const fetchedCars = response.data.voitures.map(car => ({
          id: car.id,
          make: car.marque,
          model: car.modele,
          year: car.annee,
          pricePerDay: car.prix,
          image: car.image ? `http://127.0.0.1:8000${car.image}` : null,
          available: car.disponible,
          category: car.category || 'Standard',
          transmission: car.transmission || 'Automatic',
          features: car.features || ['Air Conditioning', 'GPS', 'Bluetooth'],
          licensePlate: car.immatriculation
        }));
        setCars(fetchedCars);
        setFilteredCars(fetchedCars);
      } catch (error) {
        console.error("Error loading cars:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCars();
  }, []);

  // Filter handling
  const handleFilterChange = (filters: any) => {
    setActiveFilters(filters);
    let filtered = [...cars];

    if (filters.category.length > 0) {
      filtered = filtered.filter(car => filters.category.includes(car.category));
    }

    filtered = filtered.filter(car =>
      car.pricePerDay >= filters.priceRange[0] && car.pricePerDay <= filters.priceRange[1]
    );

    if (filters.features.length > 0) {
      filtered = filtered.filter(car =>
        filters.features.every(feature => car.features.includes(feature))
      );
    }

    if (filters.transmission.length > 0) {
      filtered = filtered.filter(car => filters.transmission.includes(car.transmission));
    }

    sortCars(filtered, sortBy);
  };

  // Sorting
  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const sortValue = e.target.value;
    setSortBy(sortValue);
    sortCars([...filteredCars], sortValue);
  };

  const sortCars = (cars: any[], sort: string) => {
    let sortedCars = [...cars];
    
    switch (sort) {
      case 'price_low_high':
        sortedCars.sort((a, b) => a.pricePerDay - b.pricePerDay);
        break;
      case 'price_high_low':
        sortedCars.sort((a, b) => b.pricePerDay - a.pricePerDay);
        break;
      case 'name_a_z':
        sortedCars.sort((a, b) => `${a.make} ${a.model}`.localeCompare(`${b.make} ${b.model}`));
        break;
      case 'year_new_old':
        sortedCars.sort((a, b) => b.year - a.year);
        break;
      default:
        break;
    }
    
    setFilteredCars(sortedCars);
  };

  // Filter management
  const removeFilter = (type: string, value?: string) => {
    let newFilters = { ...activeFilters };
    
    if (type === 'category' && value) {
      newFilters.category = newFilters.category.filter((cat: string) => cat !== value);
    } else if (type === 'transmission' && value) {
      newFilters.transmission = newFilters.transmission.filter((trans: string) => trans !== value);
    } else if (type === 'features' && value) {
      newFilters.features = newFilters.features.filter((feature: string) => feature !== value);
    } else if (type === 'price') {
      newFilters.priceRange = [0, 1500];
    }
    
    setActiveFilters(newFilters);
    handleFilterChange(newFilters);
  };

  const clearAllFilters = () => {
    const resetFilters = {
      category: [],
      priceRange: [0, 1500],
      features: [],
      transmission: []
    };
    
    setActiveFilters(resetFilters);
    handleFilterChange(resetFilters);
  };

  const renderFilterChips = () => {
    const chips = [];
    
    activeFilters.category.forEach((category: string) => {
      chips.push(
        <div key={`category-${category}`} className="inline-flex items-center bg-blue-100 text-blue-800 rounded-full px-3 py-1 mr-2 mb-2">
          <span className="mr-1 capitalize">{category}</span>
          <button onClick={() => removeFilter('category', category)} className="text-blue-800 hover:text-blue-600">
            <X size={16} />
          </button>
        </div>
      );
    });
    
    activeFilters.transmission.forEach((transmission: string) => {
      chips.push(
        <div key={`transmission-${transmission}`} className="inline-flex items-center bg-blue-100 text-blue-800 rounded-full px-3 py-1 mr-2 mb-2">
          <span className="mr-1 capitalize">{transmission}</span>
          <button onClick={() => removeFilter('transmission', transmission)} className="text-blue-800 hover:text-blue-600">
            <X size={16} />
          </button>
        </div>
      );
    });
    
    activeFilters.features.forEach((feature: string) => {
      chips.push(
        <div key={`feature-${feature}`} className="inline-flex items-center bg-blue-100 text-blue-800 rounded-full px-3 py-1 mr-2 mb-2">
          <span className="mr-1 capitalize">{feature.replace('_', ' ')}</span>
          <button onClick={() => removeFilter('features', feature)} className="text-blue-800 hover:text-blue-600">
            <X size={16} />
          </button>
        </div>
      );
    });
    
    if (activeFilters.priceRange[0] > 0 || activeFilters.priceRange[1] < 1500) {
      chips.push(
        <div key="price-range" className="inline-flex items-center bg-blue-100 text-blue-800 rounded-full px-3 py-1 mr-2 mb-2">
          <span className="mr-1">{activeFilters.priceRange[0]} - {activeFilters.priceRange[1]} MAD</span>
          <button onClick={() => removeFilter('price')} className="text-blue-800 hover:text-blue-600">
            <X size={16} />
          </button>
        </div>
      );
    }
    
    return chips;
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-10">
        <div className="flex justify-center">
          <div className="animate-pulse w-full max-w-4xl">
            <div className="h-8 bg-gray-200 rounded w-64 mb-6"></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-lg shadow">
                  <div className="h-48 bg-gray-200 rounded-t-lg"></div>
                  <div className="p-4 space-y-3">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                    <div className="h-10 bg-gray-200 rounded mt-4"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Filter */}
          <div className="md:w-80 flex-shrink-0">
            <FilterSidebar 
              isOpen={isFilterOpen} 
              onClose={() => setIsFilterOpen(false)} 
              onFilterChange={handleFilterChange} 
            />
          </div>
          
          {/* Main Content */}
          <div className="flex-grow">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-800">Our Car Collection</h1>
              <p className="text-gray-600 mt-2">
                Find the perfect vehicle for your needs
              </p>
            </div>
            
            {/* Mobile Filter Button */}
            <button
              className="md:hidden w-full bg-blue-600 text-white py-3 rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors mb-4"
              onClick={() => setIsFilterOpen(true)}
            >
              <SlidersHorizontal size={18} className="mr-2" />
              <span>Filter Cars</span>
            </button>
            
            {/* Active Filters */}
            {(activeFilters.category.length > 0 || 
              activeFilters.features.length > 0 || 
              activeFilters.transmission.length > 0 || 
              activeFilters.priceRange[0] > 0 || 
              activeFilters.priceRange[1] < 1500) && (
              <div className="mb-6 bg-white p-4 rounded-lg shadow-sm">
                <div className="flex flex-wrap items-center">
                  <div className="mr-2 mb-2 font-medium text-gray-700">Active Filters:</div>
                  {renderFilterChips()}
                  <button
                    onClick={clearAllFilters}
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium mb-2"
                  >
                    Clear All
                  </button>
                </div>
              </div>
            )}
            
            {/* Sorting and View Options */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 bg-white p-4 rounded-lg shadow-sm">
              <div className="mb-4 sm:mb-0">
                <span className="text-gray-600 mr-2">Showing {filteredCars.length} cars</span>
              </div>
              
              <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
                <div className="flex items-center">
                  <label htmlFor="sort" className="mr-2 text-gray-600 text-sm">Sort by:</label>
                  <select
                    id="sort"
                    className="border border-gray-300 rounded-lg py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={sortBy}
                    onChange={handleSortChange}
                  >
                    <option value="default">Default</option>
                    <option value="price_low_high">Price: Low to High</option>
                    <option value="price_high_low">Price: High to Low</option>
                    <option value="name_a_z">Name: A to Z</option>
                    <option value="year_new_old">Year: Newest First</option>
                  </select>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setView('grid')}
                    className={`p-2 rounded-lg ${
                      view === 'grid' 
                        ? 'bg-blue-100 text-blue-800' 
                        : 'text-gray-500 hover:bg-gray-100'
                    }`}
                    aria-label="Grid view"
                  >
                    <Grid3X3 size={20} />
                  </button>
                  <button
                    onClick={() => setView('list')}
                    className={`p-2 rounded-lg ${
                      view === 'list' 
                        ? 'bg-blue-100 text-blue-800' 
                        : 'text-gray-500 hover:bg-gray-100'
                    }`}
                    aria-label="List view"
                  >
                    <List size={20} />
                  </button>
                </div>
              </div>
            </div>
            
            {/* Cars Display */}
            {filteredCars.length > 0 ? (
              <div className={`grid gap-6 ${
                view === 'grid' 
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' 
                  : 'grid-cols-1'
              }`}>
                {filteredCars.map((car) => (
                  <div key={car.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                    {/* Image Section */}
                    <div className="relative h-48 bg-gray-200 overflow-hidden">
                      {car.image ? (
                        <img 
                          src={car.image} 
                          alt={`${car.make} ${car.model}`}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400">
                          <i className="fas fa-car text-4xl"></i>
                        </div>
                      )}
                      <div className="absolute top-2 right-2 bg-white/90 px-2 py-1 rounded-full text-sm font-semibold">
                        {car.pricePerDay} MAD/day
                      </div>
                      {!car.available && (
                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                          <span className="bg-white px-3 py-1 rounded-full text-sm font-bold text-red-600">
                            Currently Unavailable
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Info Section */}
                    <div className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-bold text-gray-800">
                          {car.make} {car.model}
                        </h3>
                        <span className="text-sm text-gray-500">{car.year}</span>
                      </div>

                      {/* Car Specifications */}
                      <div className="grid grid-cols-2 gap-3 mb-4">
                        <div>
                          <p className="text-sm text-gray-600">
                            <span className="font-semibold">Category:</span> {car.category}
                          </p>
                          <p className="text-sm text-gray-600">
                            <span className="font-semibold">Transmission:</span> {car.transmission}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">
                            <span className="font-semibold">License:</span> {car.licensePlate}
                          </p>
                          <p className="text-sm text-gray-600">
                            <span className="font-semibold">Status:</span> 
                            <span className={`ml-1 ${car.available ? 'text-green-600' : 'text-red-600'}`}>
                              {car.available ? 'Available' : 'Unavailable'}
                            </span>
                          </p>
                        </div>
                      </div>

                      {/* Features */}
                      {car.features && car.features.length > 0 && (
                        <div className="mb-4">
                          <h4 className="text-sm font-semibold text-gray-700 mb-1">Features:</h4>
                          <div className="flex flex-wrap gap-1">
                            {car.features.slice(0, 3).map((feature, index) => (
                              <span key={index} className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded">
                                {feature}
                              </span>
                            ))}
                            {car.features.length > 3 && (
                              <span className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded">
                                +{car.features.length - 3} more
                              </span>
                            )}
                          </div>
                        </div>
                      )}

                      <button
                        onClick={() => navigate(`/cars/${car.id}`)}
                        className={`w-full py-2 rounded-lg font-medium ${
                          car.available
                            ? 'bg-blue-600 text-white hover:bg-blue-700'
                            : 'bg-gray-300 text-gray-600 cursor-not-allowed'
                        }`}
                        disabled={!car.available}
                      >
                        {car.available ? 'View Details' : 'Not Available'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white p-8 rounded-lg shadow-sm text-center">
                <i className="fas fa-car text-5xl text-gray-300 mb-4"></i>
                <h3 className="text-xl font-semibold mb-2 text-gray-800">No cars found</h3>
                <p className="text-gray-600 mb-4">
                  Try adjusting your filters to find available cars.
                </p>
                <button
                  onClick={clearAllFilters}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarsPage;