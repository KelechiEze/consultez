
import React from 'react';
import { Facebook, Instagram, Twitter, Linkedin, ChevronRight, Clock } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-forest text-white pt-20">
      <div className="container mx-auto px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Intro */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-white flex items-center justify-center rounded-lg">
                    <span className="text-dark-forest font-extrabold text-xl">C</span>
                </div>
                <span className="text-2xl font-bold tracking-tight">Consultez <span className="text-lime">.</span></span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Convertual Interlogic Limited is a Nigeria-based company registered under the Nigeria Company and Allied Matters Act. We have branches and sales representatives across the country.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white bg-opacity-5 flex items-center justify-center rounded hover:bg-lime hover:text-dark-forest transition-all"><Facebook size={18} /></a>
              <a href="#" className="w-10 h-10 bg-white bg-opacity-5 flex items-center justify-center rounded hover:bg-lime hover:text-dark-forest transition-all"><Instagram size={18} /></a>
              <a href="#" className="w-10 h-10 bg-white bg-opacity-5 flex items-center justify-center rounded hover:bg-lime hover:text-dark-forest transition-all"><Twitter size={18} /></a>
              <a href="#" className="w-10 h-10 bg-white bg-opacity-5 flex items-center justify-center rounded hover:bg-lime hover:text-dark-forest transition-all"><Linkedin size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold border-b border-white border-opacity-10 pb-4">Our Products</h4>
            <ul className="space-y-3">
              {['HighSurg 30', 'Lipo Cart Professional', 'Motor System MD 11', 'TCM 3000 BL', 'Vacuson 40'].map(link => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-lime text-sm flex items-center transition-colors">
                    <ChevronRight size={14} className="mr-2" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Links 2 */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold border-b border-white border-opacity-10 pb-4">Company</h4>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Services', 'Orthopaedics', 'Contact Us'].map(link => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-lime text-sm flex items-center transition-colors">
                    <ChevronRight size={14} className="mr-2" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Opening Hours */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold border-b border-white border-opacity-10 pb-4">Business Hours</h4>
            <div className="space-y-4">
                <div className="flex items-center space-x-3 text-sm text-gray-400">
                    <Clock size={16} className="text-lime" />
                    <div className="flex-1 flex justify-between">
                        <span>Mon - Fri:</span>
                        <span className="text-white font-bold">7:30am – 5:30pm</span>
                    </div>
                </div>
                <div className="flex items-center space-x-3 text-sm text-gray-400">
                    <Clock size={16} className="text-lime" />
                    <div className="flex-1 flex justify-between">
                        <span>Saturday:</span>
                        <span className="text-white font-bold">7:30am – 3:00pm</span>
                    </div>
                </div>
                <div className="flex items-center space-x-3 text-sm text-gray-400">
                    <Clock size={16} className="text-red-400" />
                    <div className="flex-1 flex justify-between">
                        <span>Sunday:</span>
                        <span className="text-white font-bold">Closed</span>
                    </div>
                </div>
            </div>
            <div className="pt-4">
                <p className="text-xs text-lime font-black uppercase tracking-widest">Emergency Support</p>
                <p className="text-xl font-bold mt-1">+234 9130917332</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Copyright */}
      <div className="border-t border-white border-opacity-5 py-8">
        <div className="container mx-auto px-6 lg:px-8 flex flex-col md:row justify-between items-center text-sm text-gray-500">
          <p>© Copyright 2023 Convertual Interlogic Limited. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-lime">Privacy Policy</a>
            <a href="#" className="hover:text-lime">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
