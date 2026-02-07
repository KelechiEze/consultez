
import React from 'react';
import { Microscope, Activity, Droplets, Settings, Layers, HeartPulse } from 'lucide-react';

const specialties = [
  { 
    title: 'ENT Surgery', 
    desc: 'Precision instruments and systems optimized for Otolaryngology procedures.',
    icon: <Microscope size={32} />
  },
  { 
    title: 'Infiltration Pumps', 
    desc: 'Reliable infiltration systems for efficient fluid management.',
    icon: <Droplets size={32} />
  },
  { 
    title: 'Lipo Infiltration', 
    desc: 'Advanced solutions for Liposuction and tissue preparation.',
    icon: <Activity size={32} />
  },
  { 
    title: 'Motor System MD 30', 
    desc: 'The industry standard for power, reliability and versatility in surgery.',
    icon: <Settings size={32} />
  },
  { 
    title: 'HighSurg 30', 
    desc: 'High-performance surgical motor system for diverse clinical needs.',
    icon: <HeartPulse size={32} />
  },
  { 
    title: 'Surgical Textiles', 
    desc: 'Best disposable single-use drapes, gowns and surgical packs.',
    icon: <Layers size={32} />
  },
];

const SpecializedSurgical: React.FC = () => {
  return (
    <section className="py-24 lg:py-32 bg-dark-forest text-white">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="text-lime text-xs font-black uppercase tracking-[0.3em] block mb-4">Core Expertise</span>
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
              Best Disposable <br />
              <span className="text-lime">Surgical Textiles</span> & Equipment
            </h2>
          </div>
          <p className="text-gray-400 max-w-sm text-sm leading-relaxed">
            Leading supplier of single-use drapes, gowns and surgical packs at competitive prices, representing reputable international manufacturers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-12">
          {specialties.map((item, idx) => (
            <div key={idx} className="group cursor-default">
              <div className="mb-6 text-lime group-hover:scale-110 transition-transform duration-300 origin-left">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 flex items-center">
                {item.title}
                <div className="h-px w-0 group-hover:w-12 bg-lime ml-4 transition-all duration-500"></div>
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecializedSurgical;
