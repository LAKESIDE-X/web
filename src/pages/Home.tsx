import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import HeroBanner from '../components/HeroBanner';
import CategoryGrid from '../components/CategoryGrid';
import FeaturedProducts from '../components/FeaturedProducts';
import StoreLocations from '../components/StoreLocations';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-16">
        <HeroBanner />
        <CategoryGrid />
        <FeaturedProducts />
        <StoreLocations />
      </main>
      <Footer />
    </div>
  );
}