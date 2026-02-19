import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { Filter, Grid, List } from 'lucide-react';

export default function Products() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('default');
  const [filterCategory, setFilterCategory] = useState('all');

  const products = [
    {
      id: '1',
      name: 'Paracetamol 500mg Tablets',
      price: 1200,
      originalPrice: 1500,
      image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      category: 'Pain Relief',
      prescriptionRequired: false,
      inStock: true,
      discount: 20
    },
    {
      id: '2',
      name: 'Vitamin C 1000mg Tablets',
      price: 3500,
      image: 'https://placehold.co/400x400',
      category: 'Vitamins',
      prescriptionRequired: false,
      inStock: true
    },
    {
      id: '3',
      name: 'Digital Blood Pressure Monitor',
      price: 15000,
      originalPrice: 18000,
      image: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      category: 'Medical Devices',
      prescriptionRequired: false,
      inStock: true,
      discount: 17
    },
    {
      id: '4',
      name: 'Amoxicillin 500mg Capsules',
      price: 2800,
      image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      category: 'Antibiotics',
      prescriptionRequired: true,
      inStock: true
    },
    {
      id: '5',
      name: 'Omega-3 Fish Oil Capsules',
      price: 4200,
      image: 'https://images.unsplash.com/photo-1559181567-c3190ca9959b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      category: 'Supplements',
      prescriptionRequired: false,
      inStock: false
    },
    {
      id: '6',
      name: 'First Aid Kit Complete',
      price: 8500,
      originalPrice: 10000,
      image: 'https://placehold.co/400x400',
      category: 'First Aid',
      prescriptionRequired: false,
      inStock: true,
      discount: 15
    }
  ];

  const categories = ['all', 'Pain Relief', 'Vitamins', 'Medical Devices', 'Antibiotics', 'Supplements', 'First Aid'];

  const handleAddToCart = (productId: string) => {
    console.log('Adding product to cart:', productId);
  };

  const filteredProducts = products.filter(product => 
    filterCategory === 'all' || product.category === filterCategory
  );

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">All Products</h1>
            <p className="text-gray-600">Browse our complete range of healthcare products and medications.</p>
          </div>

          {/* Filters and Controls */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8 space-y-4 lg:space-y-0">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center">
                <Filter className="h-5 w-5 text-gray-400 mr-2" />
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="border border-[#C0C3B9] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#769382] focus:border-transparent"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category === 'all' ? 'All Categories' : category}
                    </option>
                  ))}
                </select>
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-[#C0C3B9] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#769382] focus:border-transparent"
              >
                <option value="default">Sort by: Default</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name: A to Z</option>
              </select>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-[#769382] text-white' : 'bg-gray-100 text-gray-600'}`}
              >
                <Grid className="h-5 w-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-[#769382] text-white' : 'bg-gray-100 text-gray-600'}`}
              >
                <List className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Products Grid */}
          <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'}`}>
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center mt-12">
            <nav className="flex items-center space-x-2">
              <button className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-[#C0C3B9] rounded-lg hover:bg-gray-50">
                Previous
              </button>
              <button className="px-3 py-2 text-sm font-medium text-white bg-[#769382] border border-[#769382] rounded-lg">
                1
              </button>
              <button className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-[#C0C3B9] rounded-lg hover:bg-gray-50">
                2
              </button>
              <button className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-[#C0C3B9] rounded-lg hover:bg-gray-50">
                3
              </button>
              <button className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-[#C0C3B9] rounded-lg hover:bg-gray-50">
                Next
              </button>
            </nav>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}