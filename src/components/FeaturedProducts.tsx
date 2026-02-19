import React from 'react';
import ProductCard from './ProductCard';

const FeaturedProducts = () => {
  const featuredProducts = [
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

  const handleAddToCart = (productId: string) => {
    console.log('Adding product to cart:', productId);
  };

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Products</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover our most popular healthcare products, from essential medications to wellness supplements.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>

        <div className="text-center mt-8">
          <a
            href="/products"
            className="inline-flex items-center px-6 py-3 bg-[#769382] text-white font-medium rounded-lg hover:bg-[#769382]/90 transition-colors"
          >
            View All Products
            <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;