
import React from 'react';
import { Map, Globe, ShieldCheck, Users } from 'lucide-react';

const NationwideNetwork: React.FC = () => {
  return (
    <section className="py-24 lg:py-32 bg-white relative overflow-hidden">
      {/* Decorative Background Pattern */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gray-50 skew-x-[-12deg] translate-x-1/4 -z-0"></div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <div className="lg:w-1/2">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800" 
                alt="Modern Hospital Facility" 
                className="rounded-[2.5rem] shadow-2xl grayscale hover:grayscale-0 transition-all duration-1000 border-8 border-white"
              />
              <div className="absolute -bottom-6 -right-6 bg-lime p-10 rounded-3xl shadow-xl max-w-xs">
                <p className="text-dark-forest font-black text-2xl leading-none mb-2">Lagos</p>
                <p className="text-dark-forest font-bold text-xs uppercase tracking-widest">Corporate Headquarters</p>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2">
            <span className="inline-block bg-dark-forest text-lime text-xs font-black px-3 py-1 mb-6 uppercase tracking-[0.2em] rounded">
              Nationwide Presence
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-dark-forest leading-[1.1] mb-8">
              Reliable Healthcare <br /> Reach Across Nigeria.
            </h2>
            <p className="text-gray-500 mb-10 leading-relaxed text-lg">
              Registered under the Nigeria Company and Allied Matters Act of 1990, we maintain a robust network of branches and sales representatives strategically located to serve the nation. Our headquarters in Ogudu G.R.A ensures seamless distribution.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="flex items-start space-x-4">
                <div className="mt-1 bg-lime/10 p-2 rounded-lg">
                  <ShieldCheck size={24} className="text-dark-forest" />
                </div>
                <div>
                  <h4 className="font-bold text-dark-forest mb-1">CAMA Registered</h4>
                  <p className="text-xs text-gray-400">Fully compliant with the 1990 Company Act, ensuring transparent business.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="mt-1 bg-lime/10 p-2 rounded-lg">
                  <Users size={24} className="text-dark-forest" />
                </div>
                <div>
                  <h4 className="font-bold text-dark-forest mb-1">Local Sales Experts</h4>
                  <p className="text-xs text-gray-400">Knowledgeable reps across the country for personalized service.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="mt-1 bg-lime/10 p-2 rounded-lg">
                  <Globe size={24} className="text-dark-forest" />
                </div>
                <div>
                  <h4 className="font-bold text-dark-forest mb-1">Logistics Pipeline</h4>
                  <p className="text-xs text-gray-400">Fast delivery from our central hub to any state in Nigeria.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="mt-1 bg-lime/10 p-2 rounded-lg">
                  <Map size={24} className="text-dark-forest" />
                </div>
                <div>
                  <h4 className="font-bold text-dark-forest mb-1">Ogudu G.R.A Hub</h4>
                  <p className="text-xs text-gray-400">Centralized management from our Lagos corporate office.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NationwideNetwork;
