import React from 'react';
import { MapPin, Clock, Phone } from 'lucide-react';

const StoreLocations = () => {
  const stores = [
    {
      id: 1,
      name: 'PharmaPlus Victoria Island',
      address: '123 Ahmadu Bello Way, Victoria Island, Lagos',
      phone: '+234 801 234 5678',
      hours: '24 Hours',
      isOpen24Hours: true
    },
    {
      id: 2,
      name: 'PharmaPlus Ikeja',
      address: '45 Allen Avenue, Ikeja, Lagos',
      phone: '+234 802 345 6789',
      hours: '24 Hours',
      isOpen24Hours: true
    },
    {
      id: 3,
      name: 'PharmaPlus Lekki',
      address: '78 Admiralty Way, Lekki Phase 1, Lagos',
      phone: '+234 803 456 7890',
      hours: '24 Hours',
      isOpen24Hours: true
    }
  ];

  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">24-Hour Store Locations</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Visit our physical stores for immediate assistance and product pickup. All locations are open 24/7 for your convenience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stores.map((store) => (
            <div key={store.id} className="bg-white rounded-lg border border-[#C0C3B9] p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">{store.name}</h3>
                {store.isOpen24Hours && (
                  <span className="bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded-full">
                    24/7
                  </span>
                )}
              </div>

              <div className="space-y-3">
                <div className="flex items-start">
                  <MapPin className="h-5 w-5 text-[#769382] mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600 text-sm">{store.address}</span>
                </div>

                <div className="flex items-center">
                  <Phone className="h-5 w-5 text-[#769382] mr-2 flex-shrink-0" />
                  <a href={`tel:${store.phone}`} className="text-gray-600 text-sm hover:text-[#769382] transition-colors">
                    {store.phone}
                  </a>
                </div>

                <div className="flex items-center">
                  <Clock className="h-5 w-5 text-[#769382] mr-2 flex-shrink-0" />
                  <span className="text-gray-600 text-sm">{store.hours}</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-[#C0C3B9]">
                <button className="w-full bg-[#769382] text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-[#769382]/90 transition-colors">
                  Get Directions
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StoreLocations;