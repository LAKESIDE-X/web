import React from 'react';
import { Link } from 'react-router-dom';
import { Video, Calendar, Clock } from 'lucide-react';

const HeroBanner = () => {
  return (
    <section className="relative bg-gradient-to-r from-[#769382] to-[#769382]/80 text-white">
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Healthcare at Your Fingertips
            </h1>
            <p className="text-xl mb-8 text-white/90">
              Consult with licensed pharmacists and healthcare professionals from the comfort of your home. Get expert advice, prescription reviews, and health guidance.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link
                to="/telehealth"
                className="inline-flex items-center justify-center px-6 py-3 bg-white text-[#769382] font-semibold rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Video className="h-5 w-5 mr-2" />
                Book a Consultation
              </Link>
              <Link
                to="/prescription"
                className="inline-flex items-center justify-center px-6 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-[#769382] transition-colors"
              >
                Upload Prescription
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-2" />
                <span>24/7 Available</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-2" />
                <span>Quick Response</span>
              </div>
              <div className="flex items-center">
                <Video className="h-4 w-4 mr-2" />
                <span>Licensed Professionals</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Healthcare professional consultation"
              className="rounded-lg shadow-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;