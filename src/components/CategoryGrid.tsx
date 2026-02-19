import React from 'react';
import { Link } from 'react-router-dom';
import { Pill, Heart, Shield, Stethoscope, TestTube, Bandage } from 'lucide-react';

const CategoryGrid = () => {
  const categories = [
    {
      name: 'Drugs',
      icon: Pill,
      description: 'Prescription & OTC medications',
      href: '/products?category=drugs',
      color: 'bg-blue-50 text-blue-600'
    },
    {
      name: 'Vitamins & Supplements',
      icon: Heart,
      description: 'Health supplements & vitamins',
      href: '/products?category=vitamins',
      color: 'bg-green-50 text-green-600'
    },
    {
      name: 'Medical Devices',
      icon: Stethoscope,
      description: 'Diagnostic & monitoring devices',
      href: '/products?category=devices',
      color: 'bg-purple-50 text-purple-600'
    },
    {
      name: 'Sexual Health',
      icon: Shield,
      description: 'Contraceptives & wellness',
      href: '/products?category=sexual-health',
      color: 'bg-pink-50 text-pink-600'
    },
    {
      name: 'Laboratory Tests',
      icon: TestTube,
      description: 'Home testing kits',
      href: '/products?category=lab-tests',
      color: 'bg-yellow-50 text-yellow-600'
    },
    {
      name: 'First Aid & Surgicals',
      icon: Bandage,
      description: 'Emergency & surgical supplies',
      href: '/products?category=first-aid',
      color: 'bg-red-50 text-red-600'
    }
  ];

  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
          Shop by Category
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <Link
                key={category.name}
                to={category.href}
                className="group bg-white rounded-lg border border-[#C0C3B9] p-6 hover:shadow-lg transition-all duration-200 hover:border-[#769382]"
              >
                <div className="flex items-center mb-4">
                  <div className={`p-3 rounded-lg ${category.color} group-hover:scale-110 transition-transform`}>
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <h3 className="ml-4 text-lg font-semibold text-gray-900 group-hover:text-[#769382] transition-colors">
                    {category.name}
                  </h3>
                </div>
                <p className="text-gray-600 mb-4">{category.description}</p>
                <div className="flex items-center text-[#769382] font-medium">
                  Explore
                  <svg className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;