import React, { useState } from 'react';
import { X, ChevronDown, ChevronUp } from 'lucide-react';

interface FilterSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onFilterChange: (filters: any) => void;
}

const FilterSidebar: React.FC<FilterSidebarProps> = ({ isOpen, onClose, onFilterChange }) => {
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    price: true,
    features: true,
    transmission: true
  });

  const [filters, setFilters] = useState({
    category: [],
    priceRange: [0, 500],
    features: [],
    transmission: []
  });

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleCategoryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    setFilters(prev => {
      const newCategories = checked 
        ? [...prev.category, value]
        : prev.category.filter(cat => cat !== value);
      
      return { ...prev, category: newCategories };
    });
  };

  const handleFeatureChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    setFilters(prev => {
      const newFeatures = checked 
        ? [...prev.features, value]
        : prev.features.filter(feat => feat !== value);
      
      return { ...prev, features: newFeatures };
    });
  };

  const handleTransmissionChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    setFilters(prev => {
      const newTransmission = checked 
        ? [...prev.transmission, value]
        : prev.transmission.filter(trans => trans !== value);
      
      return { ...prev, transmission: newTransmission };
    });
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      priceRange: name === 'min' 
        ? [parseInt(value), prev.priceRange[1]]
        : [prev.priceRange[0], parseInt(value)]
    }));
  };

  const applyFilters = () => {
    onFilterChange(filters);
    if (window.innerWidth < 768) {
      onClose();
    }
  };

  const resetFilters = () => {
    setFilters({
      category: [],
      priceRange: [0, 500],
      features: [],
      transmission: []
    });
    onFilterChange({
      category: [],
      priceRange: [0, 500],
      features: [],
      transmission: []
    });
  };

  return (
    <div 
      className={`fixed md:relative inset-y-0 left-0 w-full md:w-80 bg-white md:transform-none shadow-lg md:shadow-none z-30 transition-transform duration-300 ${
        isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      } overflow-y-auto`}
    >
      <div className="p-5">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Filters</h2>
          <button 
            onClick={onClose}
            className="md:hidden p-1 text-secondary-500 hover:text-secondary-700 rounded-full hover:bg-secondary-100 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Categories */}
        <div className="mb-6 border-b border-secondary-200 pb-6">
          <button 
            className="flex items-center justify-between w-full text-left font-medium mb-4"
            onClick={() => toggleSection('category')}
          >
            <span>Car Categories</span>
            {expandedSections.category ? (
              <ChevronUp size={18} className="text-secondary-500" />
            ) : (
              <ChevronDown size={18} className="text-secondary-500" />
            )}
          </button>
          
          {expandedSections.category && (
            <div className="space-y-2">
              {['Economy', 'Compact', 'Sedan', 'SUV', 'Luxury', 'Electric'].map((category) => (
                <label key={category} className="flex items-center space-x-3 cursor-pointer">
                  <input 
                    type="checkbox" 
                    value={category.toLowerCase()} 
                    checked={filters.category.includes(category.toLowerCase())}
                    onChange={handleCategoryChange}
                    className="w-4 h-4 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
                  />
                  <span className="text-secondary-700">{category}</span>
                </label>
              ))}
            </div>
          )}
        </div>
        
        {/* Price Range */}
        <div className="mb-6 border-b border-secondary-200 pb-6">
          <button 
            className="flex items-center justify-between w-full text-left font-medium mb-4"
            onClick={() => toggleSection('price')}
          >
            <span>Price Range</span>
            {expandedSections.price ? (
              <ChevronUp size={18} className="text-secondary-500" />
            ) : (
              <ChevronDown size={18} className="text-secondary-500" />
            )}
          </button>
          
          {expandedSections.price && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-secondary-700 text-sm">${filters.priceRange[0]}</span>
                <span className="text-secondary-700 text-sm">${filters.priceRange[1]}</span>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-2">
                <input 
                  type="range" 
                  min="0" 
                  max="500" 
                  name="min"
                  value={filters.priceRange[0]} 
                  onChange={handlePriceChange}
                  className="w-full"
                />
                <input 
                  type="range" 
                  min="0" 
                  max="500" 
                  name="max"
                  value={filters.priceRange[1]} 
                  onChange={handlePriceChange}
                  className="w-full"
                />
              </div>
              <div className="flex justify-between">
                <div>
                  <label className="block text-xs text-secondary-500 mb-1">Min</label>
                  <input 
                    type="number" 
                    min="0" 
                    max={filters.priceRange[1]} 
                    name="min"
                    value={filters.priceRange[0]} 
                    onChange={handlePriceChange}
                    className="input py-1 px-2 w-20 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-secondary-500 mb-1">Max</label>
                  <input 
                    type="number" 
                    min={filters.priceRange[0]} 
                    max="500" 
                    name="max"
                    value={filters.priceRange[1]} 
                    onChange={handlePriceChange}
                    className="input py-1 px-2 w-20 text-sm"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
        
        {/* Features */}
        <div className="mb-6 border-b border-secondary-200 pb-6">
          <button 
            className="flex items-center justify-between w-full text-left font-medium mb-4"
            onClick={() => toggleSection('features')}
          >
            <span>Features</span>
            {expandedSections.features ? (
              <ChevronUp size={18} className="text-secondary-500" />
            ) : (
              <ChevronDown size={18} className="text-secondary-500" />
            )}
          </button>
          
          {expandedSections.features && (
            <div className="space-y-2">
              {['Air Conditioning', 'Bluetooth', 'GPS', 'Leather Seats', 'Sunroof', 'Backup Camera'].map((feature) => (
                <label key={feature} className="flex items-center space-x-3 cursor-pointer">
                  <input 
                    type="checkbox" 
                    value={feature.toLowerCase().replace(' ', '_')} 
                    checked={filters.features.includes(feature.toLowerCase().replace(' ', '_'))}
                    onChange={handleFeatureChange}
                    className="w-4 h-4 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
                  />
                  <span className="text-secondary-700">{feature}</span>
                </label>
              ))}
            </div>
          )}
        </div>
        
        {/* Transmission */}
        <div className="mb-6">
          <button 
            className="flex items-center justify-between w-full text-left font-medium mb-4"
            onClick={() => toggleSection('transmission')}
          >
            <span>Transmission</span>
            {expandedSections.transmission ? (
              <ChevronUp size={18} className="text-secondary-500" />
            ) : (
              <ChevronDown size={18} className="text-secondary-500" />
            )}
          </button>
          
          {expandedSections.transmission && (
            <div className="space-y-2">
              {['Automatic', 'Manual'].map((transmission) => (
                <label key={transmission} className="flex items-center space-x-3 cursor-pointer">
                  <input 
                    type="checkbox" 
                    value={transmission.toLowerCase()} 
                    checked={filters.transmission.includes(transmission.toLowerCase())}
                    onChange={handleTransmissionChange}
                    className="w-4 h-4 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
                  />
                  <span className="text-secondary-700">{transmission}</span>
                </label>
              ))}
            </div>
          )}
        </div>
        
        {/* Action Buttons */}
        <div className="flex flex-col space-y-3">
          <button 
            onClick={applyFilters}
            className="btn-primary w-full"
          >
            Apply Filters
          </button>
          <button 
            onClick={resetFilters}
            className="btn-outline w-full"
          >
            Reset Filters
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;