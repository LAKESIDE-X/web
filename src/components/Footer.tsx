import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = 2026;

  return (
    <footer className="bg-gray-50 border-t border-[#C0C3B9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-semibold text-[#769382] mb-4">PharmaPlus</h3>
            <p className="text-gray-600 mb-4">
              Your trusted online pharmacy providing quality healthcare products and services.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-[#769382] transition-colors">
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </a>
              <a href="#" className="text-gray-400 hover:text-[#769382] transition-colors">
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </a>
              <a href="#" className="text-gray-400 hover:text-[#769382] transition-colors">
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/products" className="text-gray-600 hover:text-[#769382] transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/prescription" className="text-gray-600 hover:text-[#769382] transition-colors">
                  Upload Prescription
                </Link>
              </li>
              <li>
                <Link to="/telehealth" className="text-gray-600 hover:text-[#769382] transition-colors">
                  Telehealth
                </Link>
              </li>
              <li>
                <Link to="/stores" className="text-gray-600 hover:text-[#769382] transition-colors">
                  Store Locator
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Service</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/contact" className="text-gray-600 hover:text-[#769382] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-[#769382] transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-[#769382] transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-[#769382] transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <Phone className="h-5 w-5 text-[#769382] mr-2" />
                <span className="text-gray-600">+234 800 123 4567</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-[#769382] mr-2" />
                <span className="text-gray-600">support@pharmaplus.ng</span>
              </div>
              <div className="flex items-start">
                <MapPin className="h-5 w-5 text-[#769382] mr-2 mt-0.5" />
                <span className="text-gray-600">Lagos, Nigeria</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-[#C0C3B9]">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-600 text-sm">
              © {currentYear} PharmaPlus. All rights reserved.
            </p>
            <div className="mt-4 md:mt-0">
              <Link to="/blog" className="text-gray-600 hover:text-[#769382] transition-colors text-sm">
                Health News & Tips
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;