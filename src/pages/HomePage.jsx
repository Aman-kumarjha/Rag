import React from 'react';
import SearchSection from '../components/SearchSection';
import RecommendationDisplay from '../components/RecommendationDisplay';
import ProductComparison from '../components/ProductComparison';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-8 px-4 md:px-16">
        <h1 className="text-3xl md:text-4xl font-bold text-center">
          E-Commerce Product Recommendations
        </h1>
      </header>

      {/* Main Content */}
      <main className="px-4 py-8 md:px-16 space-y-12">
        {/* Search Section */}
        <section className="w-full">
          <SearchSection />
        </section>

        {/* Recommendation Display Section */}
        <section className="w-full">
          <RecommendationDisplay />
        </section>

        {/* Product Comparison Section */}
        <section className="w-full">
          <ProductComparison />
        </section>
      </main>
    </div>
  );
};

export default HomePage;
