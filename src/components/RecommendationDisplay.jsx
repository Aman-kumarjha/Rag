import React, { useState, useMemo } from 'react';

const RecommendationDisplay = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const productsPerPage = 8;

  // Placeholder product data
  const allProducts = [
    {
      id: 1,
      title: "Wireless Bluetooth Headphones with Noise Cancellation",
      price: 129.99,
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
      tag: "Recommended for you"
    },
    {
      id: 2,
      title: "Gaming Laptop with RTX 4060 Graphics",
      price: 1299.99,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1603302576830-37561eb2b25a?w=400&h=300&fit=crop",
      tag: "Based on your search history"
    },
    {
      id: 3,
      title: "Smart Fitness Watch with Heart Rate Monitor",
      price: 199.99,
      rating: 4.3,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",
      tag: "Trending now"
    },
    {
      id: 4,
      title: "Wireless Charging Pad for Multiple Devices",
      price: 49.99,
      rating: 4.1,
      image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=300&fit=crop",
      tag: "Popular choice"
    },
    {
      id: 5,
      title: "Portable Bluetooth Speaker with Waterproof Design",
      price: 79.99,
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop",
      tag: "Best seller"
    },
    {
      id: 6,
      title: "4K Action Camera with Stabilization",
      price: 299.99,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=300&fit=crop",
      tag: "Editor's choice"
    },
    {
      id: 7,
      title: "Mechanical Gaming Keyboard with RGB Backlight",
      price: 149.99,
      rating: 4.4,
      image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=300&fit=crop",
      tag: "Gaming essential"
    },
    {
      id: 8,
      title: "Ultra-wide Curved Gaming Monitor 34\"",
      price: 449.99,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=300&fit=crop",
      tag: "Premium pick"
    },
    {
      id: 9,
      title: "Wireless Gaming Mouse with 25K DPI Sensor",
      price: 89.99,
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop",
      tag: "Pro gamer choice"
    },
    {
      id: 10,
      title: "Noise Cancelling Wireless Earbuds",
      price: 179.99,
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400&h=300&fit=crop",
      tag: "Audio excellence"
    },
    {
      id: 11,
      title: "Smart Home Security Camera System",
      price: 199.99,
      rating: 4.2,
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
      tag: "Home security"
    },
    {
      id: 12,
      title: "Portable Power Bank 20,000mAh",
      price: 39.99,
      rating: 4.3,
      image: "https://images.unsplash.com/photo-1609592806595-3c778a21d3a6?w=400&h=300&fit=crop",
      tag: "Travel essential"
    },
    {
      id: 13,
      title: "Smart LED Strip Lights with App Control",
      price: 29.99,
      rating: 4.0,
      image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=300&fit=crop",
      tag: "Smart lighting"
    },
    {
      id: 14,
      title: "Wireless Car Charger with Fast Charging",
      price: 59.99,
      rating: 4.4,
      image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop",
      tag: "Car accessory"
    },
    {
      id: 15,
      title: "Bluetooth Smart Scale with Body Composition",
      price: 89.99,
      rating: 4.1,
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
      tag: "Health & fitness"
    },
    {
      id: 16,
      title: "Portable Projector with 4K Support",
      price: 399.99,
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop",
      tag: "Entertainment"
    },
    {
      id: 17,
      title: "Wireless Gaming Headset with 7.1 Surround",
      price: 159.99,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&h=300&fit=crop",
      tag: "Gaming audio"
    },
    {
      id: 18,
      title: "Smart Coffee Maker with App Control",
      price: 199.99,
      rating: 4.3,
      image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&h=300&fit=crop",
      tag: "Smart kitchen"
    },
    {
      id: 19,
      title: "Portable Bluetooth Printer for Photos",
      price: 89.99,
      rating: 4.2,
      image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=300&fit=crop",
      tag: "Mobile printing"
    },
    {
      id: 20,
      title: "Smart Mirror with Fitness Tracking",
      price: 599.99,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
      tag: "Smart home"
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

  // Placeholder click handler
  const handleProductClick = (product) => {
    console.log('Product clicked:', product);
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
      top: document.querySelector('.recommendation-section')?.offsetTop - 100,
      behavior: 'smooth'
    });
  };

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

  return (
    <div className="recommendation-section bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Recommended Products</h2>
          <p className="text-gray-600 mt-1">
            Showing {startIndex + 1}-{Math.min(endIndex, allProducts.length)} of {allProducts.length} products
          </p>
        </div>
        <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
          View All →
        </button>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
        {currentProducts.map((product) => (
          <div
            key={product.id}
            onClick={() => handleProductClick(product)}
            className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden cursor-pointer transform transition-all duration-300 hover:shadow-lg hover:scale-105 hover:-translate-y-1"
          >
            {/* Product Image */}
            <div className="relative h-48 bg-gray-100 overflow-hidden">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/400x300?text=Product+Image';
                }}
              />
              {/* Tag */}
              <div className="absolute top-2 left-2">
                <span className="inline-block px-2 py-1 bg-blue-600 text-white text-xs font-medium rounded-full shadow-sm">
                  {product.tag}
                </span>
              </div>
            </div>

            {/* Product Info */}
            <div className="p-4 space-y-3">
              {/* Title */}
              <h3 className="font-semibold text-gray-800 text-sm leading-tight line-clamp-2 min-h-[2.5rem]">
                {product.title}
              </h3>

              {/* Price */}
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-gray-900">
                  ${product.price.toFixed(2)}
                </span>
                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                  Details
                </button>
              </div>

              {/* Rating */}
              <div className="flex items-center justify-between">
                <StarRating rating={product.rating} />
                <span className="text-xs text-gray-500">Free shipping</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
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
      <div className="text-center mt-4 text-sm text-gray-500">
        Page {currentPage} of {totalPages} • {allProducts.length} total products
      </div>
    </div>
  );
};

export default RecommendationDisplay;


