
import React from 'react';
import { Facebook, Instagram, Twitter, Linkedin, ChevronRight, Clock, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-forest text-white pt-24 border-t border-white/5">
      <div className="container mx-auto px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          {/* Company Intro */}
          <div className="space-y-8">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-lime flex items-center justify-center rounded-xl">
                <span className="text-dark-forest font-black text-xl">CI</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black tracking-tighter">CONVERTUAL</span>
                <span className="text-lime text-[10px] font-bold uppercase tracking-[0.2em]">INTERLOGIC LTD</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed font-medium">
              Registered under the Nigeria Company and Allied Matters Act of 1990. Leading distributor of high-precision Orthopaedic Implants & disposable surgical textiles in Nigeria.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-11 h-11 bg-white/5 flex items-center justify-center rounded-xl hover:bg-lime hover:text-dark-forest transition-all border border-white/10">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-8">
            <h4 className="text-sm font-black uppercase tracking-[0.2em] text-white border-b border-white/10 pb-5">Core Portfolio</h4>
            <ul className="space-y-4">
              {['Orthopaedic Implants', 'Bone Surgery Equipment', 'Surgical Textiles', 'Motor System MD 11', 'Infiltration Pumps'].map(link => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-lime text-xs font-bold uppercase tracking-widest flex items-center transition-colors">
                    <ChevronRight size={14} className="mr-3 text-lime" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Corporate */}
          <div className="space-y-8">
            <h4 className="text-sm font-black uppercase tracking-[0.2em] text-white border-b border-white/10 pb-5">Corporate</h4>
            <ul className="space-y-4">
              {['Home', 'About Us', 'Success Journey', 'Nationwide Network', 'Contact Us'].map(link => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-lime text-xs font-bold uppercase tracking-widest flex items-center transition-colors">
                    <ChevronRight size={14} className="mr-3 text-lime" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Info */}
          <div className="space-y-8">
            <h4 className="text-sm font-black uppercase tracking-[0.2em] text-white border-b border-white/10 pb-5">Head Office</h4>
            <div className="space-y-6">
                <div className="flex items-start space-x-4 text-sm text-gray-400">
                    <MapPin size={20} className="text-lime mt-1 flex-shrink-0" />
                    <p className="leading-relaxed">15, Ramat Crescent Ogudu G.R.A Lagos, Nigeria</p>
                </div>
                <div className="flex items-center space-x-4 text-sm text-gray-400">
                    <Clock size={20} className="text-lime flex-shrink-0" />
                    <div className="flex-1">
                        <p className="text-white font-bold">Mon - Fri: 7:30am – 5:30pm</p>
                        <p className="text-[10px] uppercase tracking-widest mt-1">Saturday: 7:30am – 3:00pm</p>
                    </div>
                </div>
                <div className="pt-4 border-t border-white/10">
                    <p className="text-[10px] text-lime font-black uppercase tracking-widest mb-1">Direct Procurement</p>
                    <p className="text-2xl font-black text-white">+234 9130917332</p>
                </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Copyright */}
      <div className="border-t border-white/5 py-10">
        <div className="container mx-auto px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">
          <p>© 2023 Convertual Interlogic Limited. RC 1990 Registered.</p>
          <div className="flex space-x-8 mt-6 md:mt-0">
            <a href="#" className="hover:text-lime transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-lime transition-colors">Terms of Supply</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
