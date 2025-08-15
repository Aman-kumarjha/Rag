import React, { useState } from 'react';

const SearchSection = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSentiment, setSelectedSentiment] = useState('all');

  // Placeholder data
  const brands = ['Apple', 'Samsung', 'Nike', 'Adidas', 'Sony', 'LG', 'Dell', 'HP'];
  const categories = ['Electronics', 'Clothing', 'Home & Garden', 'Sports', 'Books', 'Automotive'];
  const recentSearches = ['laptop gaming', 'wireless headphones', 'smartphone 5G', 'running shoes'];

  // Placeholder functions
  const handleSearch = () => {
    console.log('Search query:', searchQuery);
    console.log('Filters:', { priceRange, selectedBrand, selectedCategory, selectedSentiment });
  };

  const handleFilterChange = () => {
    console.log('Filters updated:', { priceRange, selectedBrand, selectedCategory, selectedSentiment });
  };

  const handleRecentSearchClick = (search) => {
    setSearchQuery(search);
    console.log('Recent search clicked:', search);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Find Your Perfect Product</h2>
      
      {/* Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="flex-1 relative">
          <input
            type="text"
            placeholder="Search products, categories, or features"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
          />
        </div>
        <button
          onClick={handleSearch}
          className="px-6 py-3 bg-blue-600 text-white font-medium rounded-md shadow-sm hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200"
        >
          Search
        </button>
      </div>

      {/* Filters */}
      <div className="space-y-4 mb-6">
        <h3 className="text-lg font-semibold text-gray-700">Filters</h3>
        
        {/* Price Range */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Min Price</label>
            <input
              type="number"
              placeholder="0"
              value={priceRange.min}
              onChange={(e) => {
                setPriceRange({ ...priceRange, min: e.target.value });
                handleFilterChange();
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Max Price</label>
            <input
              type="number"
              placeholder="1000"
              value={priceRange.max}
              onChange={(e) => {
                setPriceRange({ ...priceRange, max: e.target.value });
                handleFilterChange();
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
            />
          </div>
        </div>

        {/* Brand and Category */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Brand</label>
            <select
              value={selectedBrand}
              onChange={(e) => {
                setSelectedBrand(e.target.value);
                handleFilterChange();
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
            >
              <option value="">All Brands</option>
              {brands.map((brand) => (
                <option key={brand} value={brand}>{brand}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                handleFilterChange();
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
            >
              <option value="">All Categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Review Sentiment */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">Review Sentiment</label>
          <div className="flex flex-wrap gap-4">
            {[
              { value: 'all', label: 'All', color: 'bg-gray-100 text-gray-700' },
              { value: 'positive', label: 'Positive', color: 'bg-green-100 text-green-700' },
              { value: 'neutral', label: 'Neutral', color: 'bg-yellow-100 text-yellow-700' },
              { value: 'negative', label: 'Negative', color: 'bg-red-100 text-red-700' }
            ].map((option) => (
              <label key={option.value} className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="sentiment"
                  value={option.value}
                  checked={selectedSentiment === option.value}
                  onChange={(e) => {
                    setSelectedSentiment(e.target.value);
                    handleFilterChange();
                  }}
                  className="sr-only"
                />
                <span className={`px-4 py-2 rounded-md border-2 transition-all duration-200 ${
                  selectedSentiment === option.value 
                    ? `${option.color} border-blue-500` 
                    : 'bg-white border-gray-300 hover:border-gray-400'
                }`}>
                  {option.label}
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Searches / Personalized Suggestions */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-700">Recent Searches & Suggestions</h3>
        <div className="flex flex-wrap gap-2">
          {recentSearches.map((search, index) => (
            <button
              key={index}
              onClick={() => handleRecentSearchClick(search)}
              className="px-3 py-2 bg-blue-50 text-blue-700 rounded-md hover:bg-blue-100 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200 text-sm font-medium"
            >
              {search}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchSection;
