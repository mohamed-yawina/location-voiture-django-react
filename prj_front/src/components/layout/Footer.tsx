import React from 'react';
import { Link } from 'react-router-dom';
import { Car, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary-900 text-white pt-16 pb-8">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <Car size={24} className="text-primary-400" />
              <span className="text-xl font-semibold">Premier<span className="text-primary-400">Rentals</span></span>
            </div>
            <p className="text-secondary-300 mb-6">
              Premier car rental service providing luxury and economy vehicles for all your travel needs. Exceptional service and transparent pricing.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-secondary-400 hover:text-primary-400 transition-colors duration-200">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-secondary-400 hover:text-primary-400 transition-colors duration-200">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-secondary-400 hover:text-primary-400 transition-colors duration-200">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-secondary-400 hover:text-primary-400 transition-colors duration-200">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="font-semibold text-white mb-6">Quick Links</h5>
            <ul className="space-y-3">
              <li>
                <Link to="/cars" className="text-secondary-300 hover:text-primary-400 transition-colors duration-200">
                  Browse Cars
                </Link>
              </li>
              <li>
                <Link to="/locations" className="text-secondary-300 hover:text-primary-400 transition-colors duration-200">
                  Locations
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-secondary-300 hover:text-primary-400 transition-colors duration-200">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-secondary-300 hover:text-primary-400 transition-colors duration-200">
                  FAQs
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-secondary-300 hover:text-primary-400 transition-colors duration-200">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-secondary-300 hover:text-primary-400 transition-colors duration-200">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Car Categories */}
          <div>
            <h5 className="font-semibold text-white mb-6">Car Categories</h5>
            <ul className="space-y-3">
              <li>
                <Link to="/cars?category=economy" className="text-secondary-300 hover:text-primary-400 transition-colors duration-200">
                  Economy
                </Link>
              </li>
              <li>
                <Link to="/cars?category=compact" className="text-secondary-300 hover:text-primary-400 transition-colors duration-200">
                  Compact
                </Link>
              </li>
              <li>
                <Link to="/cars?category=sedan" className="text-secondary-300 hover:text-primary-400 transition-colors duration-200">
                  Sedan
                </Link>
              </li>
              <li>
                <Link to="/cars?category=suv" className="text-secondary-300 hover:text-primary-400 transition-colors duration-200">
                  SUV
                </Link>
              </li>
              <li>
                <Link to="/cars?category=luxury" className="text-secondary-300 hover:text-primary-400 transition-colors duration-200">
                  Luxury
                </Link>
              </li>
              <li>
                <Link to="/cars?category=electric" className="text-secondary-300 hover:text-primary-400 transition-colors duration-200">
                  Electric
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h5 className="font-semibold text-white mb-6">Contact Us</h5>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="text-primary-400 flex-shrink-0 mt-1" />
                <span className="text-secondary-300">123 Rental Street, Paris, France 75001</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={20} className="text-primary-400 flex-shrink-0" />
                <span className="text-secondary-300">+33 1 23 45 67 89</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={20} className="text-primary-400 flex-shrink-0" />
                <span className="text-secondary-300">info@premierrentals.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-secondary-800 text-center md:flex md:justify-between md:text-left">
          <p className="text-secondary-400 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Premier Rentals. All rights reserved.
          </p>
          <div className="space-x-4 text-sm text-secondary-400">
            <Link to="/terms" className="hover:text-primary-400 transition-colors duration-200">Terms</Link>
            <Link to="/privacy" className="hover:text-primary-400 transition-colors duration-200">Privacy</Link>
            <Link to="/cookies" className="hover:text-primary-400 transition-colors duration-200">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;