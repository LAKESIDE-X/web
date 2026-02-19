import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Loyalty() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Loyalty Scheme</h1>
            <p className="text-gray-600 mb-8">Coming soon</p>
            <p className="text-sm text-gray-500">Use Meku to generate content for this page</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}