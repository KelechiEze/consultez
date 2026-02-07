
import React from 'react';
import { PenTool, Box, Shield, Users } from 'lucide-react';

const SuccessJourney: React.FC = () => {
  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          {/* Left: Overlapping Images */}
          <div className="lg:w-1/2 relative">
            <div className="w-4/5 ml-auto rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=800" 
                alt="Nurses and Doctors" 
                className="w-full h-auto" 
              />
            </div>
            <div className="absolute -bottom-10 left-0 w-3/5 rounded-3xl overflow-hidden border-8 border-white shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1584467541268-b027b0395d2b?auto=format&fit=crop&q=80&w=400" 
                alt="Medical Equipment" 
                className="w-full h-auto" 
              />
            </div>
            {/* Team floating box */}
            <div className="absolute bottom-10 right-10 bg-white p-4 rounded-xl shadow-lg flex items-center space-x-4">
                <div className="flex -space-x-3">
                    <img className="w-10 h-10 rounded-full border-2 border-white" src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=100" alt="Doctor" />
                    <img className="w-10 h-10 rounded-full border-2 border-white" src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=100" alt="Doctor" />
                    <img className="w-10 h-10 rounded-full border-2 border-white" src="https://images.unsplash.com/photo-1559839734-2b71f1539127?auto=format&fit=crop&q=80&w=100" alt="Doctor" />
                    <div className="w-10 h-10 rounded-full border-2 border-white bg-lime flex items-center justify-center text-[10px] font-black">20+</div>
                </div>
                <div>
                    <p className="text-xs font-bold text-dark-forest">Expert Team</p>
                </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="lg:w-1/2">
            <span className="inline-block bg-lime text-dark-forest text-xs font-black px-3 py-1 mb-4 uppercase tracking-[0.2em] rounded">
              Our Legacy
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-dark-forest leading-tight mb-8">
              Decades of Trust in <br /> Medical Distribution
            </h2>
            <p className="text-gray-500 mb-10 leading-relaxed">
                Convertual Interlogic has represented reputable international manufacturers in Nigeria, gaining distinct popularity in the supply of affordable, quality-proven medical equipment and surgical disposables.
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex items-start space-x-6">
                <div className="p-3 bg-gray-50 rounded-xl">
                  <Shield size={28} className="text-dark-forest" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Quality Proven</h4>
                  <p className="text-gray-500 text-sm">Every piece of equipment is rigorously vetted for Nigerian healthcare standards and international quality compliance.</p>
                </div>
              </div>
              <div className="flex items-start space-x-6">
                <div className="p-3 bg-gray-50 rounded-xl">
                  <Users size={28} className="text-dark-forest" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Strategic Partnerships</h4>
                  <p className="text-gray-500 text-sm">Working closely with both private practitioners and government agencies to upgrade Nigeria's surgical infrastructure.</p>
                </div>
              </div>
            </div>

            <div className="mb-10">
                <div className="flex justify-between mb-2">
                    <span className="font-bold text-dark-forest">Client Satisfaction</span>
                    <span className="font-bold text-dark-forest">98%</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-dark-forest w-[98%]"></div>
                </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <button className="bg-dark-forest text-white px-8 py-4 rounded font-bold hover:bg-opacity-90">
                    Contact Representatives
                </button>
                <div className="flex items-center space-x-4">
                    <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=100" alt="Leadership" className="w-12 h-12 rounded-full border-2 border-lime" />
                    <div>
                        <p className="text-lg font-bold font-serif italic">Leadership Team</p>
                        <p className="text-xs font-bold text-lime uppercase tracking-widest">Convertual Interlogic</p>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SuccessJourney;
