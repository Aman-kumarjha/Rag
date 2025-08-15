import React, { useState, useMemo } from 'react';

const ProductComparison = () => {
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [maxCompare, setMaxCompare] = useState(4);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const productsPerPage = 8;

  // Placeholder product data with specifications
  const allProducts = [
    {
      id: 1,
      title: "Gaming Laptop RTX 4060",
      price: 1299.99,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1603302576830-37561eb2b25a?w=400&h=300&fit=crop",
      specs: {
        "Processor": "Intel i7-13700H",
        "Graphics": "RTX 4060 8GB",
        "RAM": "16GB DDR5",
        "Storage": "512GB NVMe SSD",
        "Display": "15.6\" 144Hz FHD"
      }
    },
    {
      id: 2,
      title: "MacBook Air M2",
      price: 1199.99,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop",
      specs: {
        "Processor": "Apple M2",
        "Graphics": "Integrated 10-core",
        "RAM": "8GB Unified Memory",
        "Storage": "256GB SSD",
        "Display": "13.6\" Liquid Retina"
      }
    },
    {
      id: 3,
      title: "Dell XPS 13 Plus",
      price: 1399.99,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=300&fit=crop",
      specs: {
        "Processor": "Intel i7-1360P",
        "Graphics": "Intel Iris Xe",
        "RAM": "16GB LPDDR5",
        "Storage": "512GB NVMe SSD",
        "Display": "13.4\" 4K OLED"
      }
    },
    {
      id: 4,
      title: "ASUS ROG Strix G16",
      price: 1499.99,
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=300&fit=crop",
      specs: {
        "Processor": "Intel i9-13900H",
        "Graphics": "RTX 4070 8GB",
        "RAM": "32GB DDR5",
        "Storage": "1TB NVMe SSD",
        "Display": "16\" 240Hz QHD"
      }
    },
    {
      id: 5,
      title: "Lenovo ThinkPad X1 Carbon",
      price: 1699.99,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=300&fit=crop",
      specs: {
        "Processor": "Intel i7-1370P",
        "Graphics": "Intel Iris Xe",
        "RAM": "16GB LPDDR5",
        "Storage": "512GB NVMe SSD",
        "Display": "14\" 2.8K OLED"
      }
    },
    {
      id: 6,
      title: "HP Spectre x360",
      price: 1299.99,
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=300&fit=crop",
      specs: {
        "Processor": "Intel i7-1360P",
        "Graphics": "Intel Iris Xe",
        "RAM": "16GB LPDDR5",
        "Storage": "512GB NVMe SSD",
        "Display": "13.5\" 3K2K OLED"
      }
    },
    {
      id: 7,
      title: "MSI GS66 Stealth",
      price: 1899.99,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400&h=300&fit=crop",
      specs: {
        "Processor": "Intel i9-13900H",
        "Graphics": "RTX 4080 12GB",
        "RAM": "32GB DDR5",
        "Storage": "1TB NVMe SSD",
        "Display": "15.6\" 240Hz QHD"
      }
    },
    {
      id: 8,
      title: "Razer Blade 15",
      price: 2199.99,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400&h=300&fit=crop",
      specs: {
        "Processor": "Intel i9-13900H",
        "Graphics": "RTX 4090 16GB",
        "RAM": "32GB DDR5",
        "Storage": "2TB NVMe SSD",
        "Display": "15.6\" 240Hz QHD"
      }
    }
  ];

  // Calculate pagination
  const totalPages = Math.ceil(allProducts.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;
  
  // Get current page products
  const currentProducts = useMemo(() => 
    allProducts.slice(startIndex, endIndex), 
    [startIndex, endIndex]
  );

  // Star rating component
  const StarRating = ({ rating }) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    // Add full stars
    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <svg key={`full-${i}`} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      );
    }

    // Add half star if needed
    if (hasHalfStar) {
      stars.push(
        <svg key="half" className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
          <defs>
            <linearGradient id="halfStar">
              <stop offset="50%" stopColor="#fbbf24" />
              <stop offset="50%" stopColor="#e5e7eb" />
            </linearGradient>
          </defs>
          <path fill="url(#halfStar)" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      );
    }

    // Add empty stars
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <svg key={`empty-${i}`} className="w-4 h-4 text-gray-300 fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      );
    }

    return (
      <div className="flex items-center gap-1">
        {stars}
        <span className="text-sm text-gray-600 ml-1">({rating})</span>
      </div>
    );
  };

  // Handle product selection
  const handleProductSelect = (productId) => {
    setSelectedProducts(prev => {
      if (prev.includes(productId)) {
        return prev.filter(id => id !== productId);
      } else if (prev.length < maxCompare) {
        return [...prev, productId];
      }
      return prev;
    });
  };

  // Handle compare action
  const handleCompare = () => {
    console.log('Comparing products:', selectedProducts);
    console.log('Selected product details:', allProducts.filter(p => selectedProducts.includes(p.id)));
  };

  // Handle clear selection
  const handleClearSelection = () => {
    setSelectedProducts([]);
  };

  // Handle load more
  const handleLoadMore = async () => {
    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    setCurrentPage(prev => prev + 1);
    setIsLoading(false);
  };

  // Handle page change
  const handlePageChange = (page) => {
    setCurrentPage(page);
    // Scroll to top of section
    window.scrollTo({
      top: document.querySelector('.comparison-section')?.offsetTop - 100,
      behavior: 'smooth'
    });
  };

  // Get all unique specification keys
  const allSpecKeys = useMemo(() => 
    [...new Set(allProducts.flatMap(p => Object.keys(p.specs)))], 
    [allProducts]
  );

  return (
    <div className="comparison-section bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-6 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Product Comparison</h2>
          <p className="text-gray-600 mt-1">
            Select up to {maxCompare} products to compare • Showing {startIndex + 1}-{Math.min(endIndex, allProducts.length)} of {allProducts.length} products
          </p>
        </div>
        
        <div className="flex gap-3">
          <button
            onClick={handleCompare}
            disabled={selectedProducts.length < 2}
            className="px-4 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200"
          >
            Compare ({selectedProducts.length})
          </button>
          {selectedProducts.length > 0 && (
            <button
              onClick={handleClearSelection}
              className="px-4 py-2 bg-gray-100 text-gray-700 font-medium rounded-md hover:bg-gray-200 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors duration-200"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Product Selection Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {currentProducts.map((product) => {
          const isSelected = selectedProducts.includes(product.id);
          return (
            <div
              key={product.id}
              className={`relative bg-white rounded-lg border-2 transition-all duration-200 cursor-pointer ${
                isSelected 
                  ? 'border-blue-500 shadow-lg scale-105' 
                  : 'border-gray-200 shadow-md hover:border-gray-300 hover:shadow-lg'
              }`}
              onClick={() => handleProductSelect(product.id)}
            >
              {/* Selection Checkbox */}
              <div className="absolute top-3 right-3 z-10">
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  isSelected 
                    ? 'bg-blue-500 border-blue-500' 
                    : 'bg-white border-gray-300'
                }`}>
                  {isSelected && (
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
              </div>

              {/* Product Image */}
              <div className="h-40 bg-gray-100 overflow-hidden rounded-t-lg">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/400x300?text=Product+Image';
                  }}
                />
              </div>

              {/* Product Info */}
              <div className="p-4">
                <h3 className="font-semibold text-gray-800 text-sm mb-2 line-clamp-2 min-h-[2.5rem]">
                  {product.title}
                </h3>
                
                <div className="text-lg font-bold text-gray-900 mb-2">
                  ${product.price.toFixed(2)}
                </div>
                
                <StarRating rating={product.rating} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
        {/* Page Numbers */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200"
          >
            Previous
          </button>
          
          <div className="flex items-center gap-1">
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let pageNum;
              if (totalPages <= 5) {
                pageNum = i + 1;
              } else if (currentPage <= 3) {
                pageNum = i + 1;
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + i;
              } else {
                pageNum = currentPage - 2 + i;
              }
              
              return (
                <button
                  key={pageNum}
                  onClick={() => handlePageChange(pageNum)}
                  className={`px-3 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${
                    currentPage === pageNum
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-500 bg-white border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}
          </div>
          
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200"
          >
            Next
          </button>
        </div>

        {/* Load More Button */}
        {currentPage < totalPages && (
          <button
            onClick={handleLoadMore}
            disabled={isLoading}
            className="px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200 flex items-center gap-2"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Loading...
              </>
            ) : (
              'Load More Products'
            )}
          </button>
        )}
      </div>

      {/* Page Info */}
      <div className="text-center mb-6 text-sm text-gray-500">
        Page {currentPage} of {totalPages} • {allProducts.length} total products
      </div>

      {/* Comparison Table - Only show when products are selected */}
      {selectedProducts.length >= 2 && (
        <div className="border-t pt-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Comparison Table</h3>
          
          <div className="overflow-x-auto">
            <div className="min-w-[800px]">
              {/* Header Row */}
              <div className="grid grid-cols-5 gap-4 mb-4">
                <div className="font-semibold text-gray-700 p-3 bg-gray-50 rounded-lg">Features</div>
                {selectedProducts.map(productId => {
                  const product = allProducts.find(p => p.id === productId);
                  return (
                    <div key={productId} className="text-center p-3 bg-blue-50 rounded-lg">
                      <img 
                        src={product.image} 
                        alt={product.title}
                        className="w-16 h-16 object-cover rounded mx-auto mb-2"
                      />
                      <h4 className="font-medium text-sm text-gray-800 line-clamp-2">{product.title}</h4>
                    </div>
                  );
                })}
              </div>

              {/* Price Row */}
              <div className="grid grid-cols-5 gap-4 mb-4">
                <div className="font-medium text-gray-700 p-3 bg-gray-50 rounded-lg">Price</div>
                {selectedProducts.map(productId => {
                  const product = allProducts.find(p => p.id === productId);
                  return (
                    <div key={productId} className="text-center p-3 bg-white border rounded-lg">
                      <span className="text-lg font-bold text-gray-900">${product.price.toFixed(2)}</span>
                    </div>
                  );
                })}
              </div>

              {/* Rating Row */}
              <div className="grid grid-cols-5 gap-4 mb-4">
                <div className="font-medium text-gray-700 p-3 bg-gray-50 rounded-lg">Rating</div>
                {selectedProducts.map(productId => {
                  const product = allProducts.find(p => p.id === productId);
                  return (
                    <div key={productId} className="text-center p-3 bg-white border rounded-lg">
                      <StarRating rating={product.rating} />
                    </div>
                  );
                })}
              </div>

              {/* Specifications Rows */}
              {allSpecKeys.map(specKey => (
                <div key={specKey} className="grid grid-cols-5 gap-4 mb-4">
                  <div className="font-medium text-gray-700 p-3 bg-gray-50 rounded-lg">{specKey}</div>
                  {selectedProducts.map(productId => {
                    const product = allProducts.find(p => p.id === productId);
                    const specValue = product.specs[specKey] || 'N/A';
                    return (
                      <div key={productId} className="text-center p-3 bg-white border rounded-lg">
                        <span className="text-sm text-gray-700">{specValue}</span>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {selectedProducts.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <svg className="w-16 h-16 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          <h3 className="text-lg font-medium text-gray-600 mb-2">No Products Selected</h3>
          <p className="text-gray-500">Select 2-4 products above to start comparing</p>
        </div>
      )}
    </div>
  );
};

export default ProductComparison;
