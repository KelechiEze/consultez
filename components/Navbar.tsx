
import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Search, Menu, X, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed w-full z-50">
      {/* Top Ribbon */}
      <div className="hidden lg:flex bg-white border-b border-gray-100 py-2 px-8 justify-between items-center text-sm font-medium">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2 text-gray-600">
            <Mail size={16} className="text-dark-forest" />
            <span>enquiries@convertualinterlogic.com</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-600">
            <MapPin size={16} className="text-dark-forest" />
            <span>15, Ramat Crescent Ogudu G.R.A Lagos</span>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex space-x-3 pr-4 border-r border-gray-200">
            <a href="#" className="text-gray-400 hover:text-dark-forest"><Facebook size={16} /></a>
            <a href="#" className="text-gray-400 hover:text-dark-forest"><Instagram size={16} /></a>
            <a href="#" className="text-gray-400 hover:text-dark-forest"><Twitter size={16} /></a>
            <a href="#" className="text-gray-400 hover:text-dark-forest"><Linkedin size={16} /></a>
          </div>
          <div className="flex items-center space-x-4">
            <a href="#" className="hover:text-lime">About</a>
            <a href="#" className="hover:text-lime">Faqs</a>
            <a href="#" className="hover:text-lime">Contact</a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className={`transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5 lg:py-6'}`}>
        <div className="container mx-auto px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-dark-forest flex items-center justify-center rounded-lg">
              <span className="text-lime font-extrabold text-2xl">C</span>
            </div>
            <span className={`text-2xl font-bold tracking-tight ${isScrolled ? 'text-dark-forest' : 'text-white'}`}>
              Consultez <span className="text-lime">.</span>
            </span>
          </div>

          {/* Desktop Links */}
          <div className={`hidden lg:flex items-center space-x-10 font-semibold ${isScrolled ? 'text-gray-700' : 'text-white'}`}>
            <a href="#" className="hover:text-lime transition-colors">Home</a>
            <a href="#about" className="hover:text-lime transition-colors">About Us</a>
            <a href="#products" className="hover:text-lime transition-colors">Products</a>
            <a href="#orthopaedics" className="hover:text-lime transition-colors">Orthopaedics</a>
            <a href="#testimonials" className="hover:text-lime transition-colors">Testimonials</a>
          </div>

          <div className="flex items-center space-x-6">
            <div className="hidden xl:flex items-center space-x-3">
              <div className="bg-lime p-2 rounded-full">
                <Phone size={18} className="text-dark-forest" />
              </div>
              <div className="flex flex-col">
                <span className={`text-[10px] uppercase tracking-wider ${isScrolled ? 'text-gray-500' : 'text-gray-300'}`}>Phone:</span>
                <span className={`font-bold text-sm ${isScrolled ? 'text-dark-forest' : 'text-white'}`}>+234 9130917332</span>
              </div>
            </div>
            <button className="hidden lg:block bg-dark-forest text-white px-6 py-3 rounded hover:bg-opacity-90 transition-all font-bold">
              Contact Now
            </button>
            <button className="lg:hidden text-dark-forest" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} className={isScrolled ? 'text-dark-forest' : 'text-white'} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white w-full shadow-xl absolute top-full left-0 py-6 px-6 flex flex-col space-y-4 font-semibold text-dark-forest animate-in fade-in zoom-in duration-200">
          <a href="#" onClick={() => setMobileMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setMobileMenuOpen(false)}>About Us</a>
          <a href="#products" onClick={() => setMobileMenuOpen(false)}>Products</a>
          <a href="#orthopaedics" onClick={() => setMobileMenuOpen(false)}>Orthopaedics</a>
          <a href="#testimonials" onClick={() => setMobileMenuOpen(false)}>Testimonials</a>
          <hr />
          <div className="flex items-center space-x-3 py-2">
            <Phone size={18} />
            <span>+234 9130917332</span>
          </div>
          <button className="bg-dark-forest text-white w-full py-3 rounded font-bold">
            Contact Now
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
