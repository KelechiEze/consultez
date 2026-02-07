
import React, { useState } from 'react';
import { Check, ArrowRight, ShieldCheck } from 'lucide-react';

const AboutUs: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'about' | 'mission' | 'vision'>('about');

  const content = {
    about: "Convertual Interlogic Limited is a Nigeria-based company with its corporate head office located at 15, Ramat Crescent, Ogudu G.R.A, Ogudu, Lagos Nigeria. We are one of the leading distributors of medical equipment, Orthopaedic Implants & disposable surgical textiles in Nigeria. We represent reputable international manufacturers and have been a dependable partner in the healthcare industry since our inception.",
    mission: "To be the foremost provider of innovative medical solutions in Nigeria, ensuring quality healthcare is accessible and affordable for all government and private institutions by bridging the gap between quality and price.",
    vision: "To set the standard of excellence in medical equipment distribution across Africa through integrity, quality, and technological advancement, becoming the first choice for surgical infrastructure."
  };

  return (
    <section id="about" className="py-24 lg:py-32 bg-white">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left: Text Content */}
          <div className="lg:w-1/2">
            <span className="inline-block bg-lime text-dark-forest text-xs font-black px-3 py-1 mb-4 uppercase tracking-[0.2em] rounded">
              Company Overview
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-dark-forest leading-tight mb-8">
              A Dependable Partner in <br /> 
              <span className="text-gray-400">Nigeria's Healthcare</span> Industry.
            </h2>

            {/* Tabs */}
            <div className="flex space-x-10 border-b border-gray-100 mb-8">
              {(['about', 'mission', 'vision'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-4 text-sm font-bold uppercase tracking-wider transition-all relative ${
                    activeTab === tab ? 'text-dark-forest' : 'text-gray-400'
                  }`}
                >
                  {tab === 'about' ? 'Who We Are' : `Our ${tab.charAt(0).toUpperCase() + tab.slice(1)}`}
                  {activeTab === tab && (
                    <div className="absolute bottom-0 left-0 w-full h-0.5 bg-dark-forest" />
                  )}
                </button>
              ))}
            </div>

            <p className="text-gray-600 mb-8 leading-relaxed min-h-[100px]">
              {content[activeTab]}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
              {[
                "Affordable Quality Equipment",
                "Proven Surgical Disposables",
                "Govt. & Private Hospital Supplier",
                "Reputable Int'l Manufacturer Rep"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center space-x-3">
                  <div className="bg-lime p-1 rounded-full">
                    <Check size={14} className="text-dark-forest" />
                  </div>
                  <span className="font-bold text-dark-forest text-sm">{item}</span>
                </div>
              ))}
            </div>

            <button className="bg-dark-forest text-white px-8 py-4 rounded font-extrabold hover:bg-opacity-90 transition-all flex items-center space-x-2 group">
              <span>Learn More About Us</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Right: Images Grid */}
          <div className="lg:w-1/2 relative">
            <div className="relative z-10 w-full rounded-3xl overflow-hidden shadow-2xl border-8 border-gray-50">
              <img 
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800" 
                alt="Hospital Consultation" 
                className="w-full h-auto object-cover aspect-[4/3]" 
              />
            </div>
            {/* Trust Badge */}
            <div className="absolute -bottom-8 -left-8 z-20 bg-lime p-8 rounded-2xl shadow-xl w-64 border-4 border-white">
                <ShieldCheck size={40} className="text-dark-forest mb-4" />
                <p className="text-2xl font-black text-dark-forest leading-none">Reliable</p>
                <p className="text-sm font-bold text-dark-forest opacity-80 uppercase mt-1">Dependable Partner</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
