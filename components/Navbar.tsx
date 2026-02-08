import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Menu, X, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed w-full z-50 transition-all duration-500">
      {/* Top Ribbon - Only visible when not scrolled */}
      <div className={`hidden lg:flex bg-white border-b border-gray-100 py-2.5 px-8 justify-between items-center text-sm font-medium transition-all duration-500 ${isScrolled ? '-translate-y-full opacity-0 h-0 overflow-hidden' : 'translate-y-0 opacity-100'}`}>
        <div className="flex items-center space-x-8">
          <div className="flex items-center space-x-2 text-gray-600 hover:text-dark-forest transition-colors cursor-pointer">
            <Mail size={14} className="text-lime" />
            <span className="text-[10px] font-bold uppercase tracking-wider">enquiries@convertualinterlogic.com</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-600 hover:text-dark-forest transition-colors cursor-pointer">
            <MapPin size={14} className="text-lime" />
            <span className="text-[10px] font-bold uppercase tracking-wider">15, Ramat Crescent Ogudu G.R.A Lagos</span>
          </div>
        </div>
        <div className="flex items-center space-x-6">
          <div className="flex space-x-4 pr-6 border-r border-gray-200">
            <a href="#" className="text-gray-400 hover:text-dark-forest transition-colors"><Facebook size={14} /></a>
            <a href="#" className="text-gray-400 hover:text-dark-forest transition-colors"><Instagram size={14} /></a>
            <a href="#" className="text-gray-400 hover:text-dark-forest transition-colors"><Twitter size={14} /></a>
            <a href="#" className="text-gray-400 hover:text-dark-forest transition-colors"><Linkedin size={14} /></a>
          </div>
          <div className="flex items-center space-x-4 text-[9px] font-black uppercase tracking-[0.2em] text-gray-400">
            <span className="text-lime">Service Hours:</span>
            <span className="text-dark-forest">7:30am – 5:30pm</span>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className={`transition-all duration-500 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-xl py-2' : 'bg-transparent py-4 lg:py-5'}`}>
        <div className="container mx-auto px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center group cursor-pointer">
            <div className="relative">
              {/* Updated: Longer rectangular logo */}
              <img 
                src="wace.png" 
                alt="Convertual Interlogic Logo" 
                className={`object-contain group-hover:scale-105 transition-all duration-500 ${isScrolled ? 'w-32 h-10' : 'w-40 h-14 lg:w-48 lg:h-16'}`} 
              />
              <div className={`absolute -bottom-0.5 -right-0.5 bg-lime rounded-full border-2 border-white animate-pulse ${isScrolled ? 'w-3 h-3' : 'w-4 h-4'}`}></div>
            </div>
          </div>

          {/* Desktop Links */}
          <div className={`hidden lg:flex items-center space-x-10 font-black uppercase tracking-[0.2em] text-[9px] ${isScrolled ? 'text-gray-700' : 'text-white/90'}`}>
            <a href="#" className="hover:text-lime transition-all relative group">
              Home
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-lime transition-all group-hover:w-full"></span>
            </a>
            <a href="#about" className="hover:text-lime transition-all relative group">
              About Us
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-lime transition-all group-hover:w-full"></span>
            </a>
            <a href="#products" className="hover:text-lime transition-all relative group">
              Products
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-lime transition-all group-hover:w-full"></span>
            </a>
            <a href="#orthopaedics" className="hover:text-lime transition-all relative group">
              Orthopaedics
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-lime transition-all group-hover:w-full"></span>
            </a>
            <a href="#testimonials" className="hover:text-lime transition-all relative group">
              Testimonials
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-lime transition-all group-hover:w-full"></span>
            </a>
          </div>

          <div className="flex items-center space-x-6">
            <div className="hidden xl:flex items-center space-x-3">
              <div className="bg-lime p-2 rounded-xl shadow-lg">
                <Phone size={16} className="text-dark-forest" />
              </div>
              <div className="flex flex-col">
                <span className={`text-[8px] uppercase tracking-[0.2em] font-black ${isScrolled ? 'text-gray-400' : 'text-gray-300'}`}>Direct Inquiry</span>
                <span className={`font-black text-sm tracking-tight ${isScrolled ? 'text-dark-forest' : 'text-white'}`}>+234 9130917332</span>
              </div>
            </div>
            <button className={`hidden lg:block px-8 py-3 rounded-lg transition-all font-black text-[9px] uppercase tracking-[0.2em] shadow-lg border ${isScrolled ? 'bg-dark-forest text-white border-transparent hover:bg-opacity-90' : 'bg-white/10 text-white border-white/20 backdrop-blur-md hover:bg-white hover:text-dark-forest'}`}>
              Request Quote
            </button>
            <button className="lg:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={28} className="text-dark-forest" /> : <Menu size={28} className={isScrolled ? 'text-dark-forest' : 'text-white'} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white w-full shadow-2xl absolute top-full left-0 py-8 px-6 flex flex-col space-y-6 font-black text-dark-forest animate-in fade-in slide-in-from-top-4 duration-500 rounded-b-[2rem] border-t border-gray-100">
          <a href="#" onClick={() => setMobileMenuOpen(false)} className="text-base uppercase tracking-widest border-b border-gray-50 pb-3">Home</a>
          <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-base uppercase tracking-widest border-b border-gray-50 pb-3">About Us</a>
          <a href="#products" onClick={() => setMobileMenuOpen(false)} className="text-base uppercase tracking-widest border-b border-gray-50 pb-3">Products</a>
          <a href="#orthopaedics" onClick={() => setMobileMenuOpen(false)} className="text-base uppercase tracking-widest border-b border-gray-50 pb-3">Orthopaedics</a>
          <a href="#testimonials" onClick={() => setMobileMenuOpen(false)} className="text-base uppercase tracking-widest border-b border-gray-50 pb-3">Testimonials</a>
          <div className="pt-4">
            <div className="flex items-center space-x-4 mb-6 bg-gray-50 p-4 rounded-2xl">
              <div className="bg-lime p-3 rounded-xl">
                <Phone size={20} className="text-dark-forest" />
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] uppercase tracking-widest font-black text-gray-400">Call Support</span>
                <span className="text-xl font-black">+234 9130917332</span>
              </div>
            </div>
            <button className="bg-dark-forest text-white w-full py-5 rounded-xl font-black uppercase tracking-[0.2em] text-[10px] shadow-xl">
              Request Free Quote
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;