import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const categories = [
  { 
    title: 'Neuro & Spine Surgery', 
    img: '/dasine.webp',
    items: ['Bone Implants', 'Spinal Fixation Systems']
  },
  { 
    title: 'Orthopaedic Implants', 
    img: '/klants.webp',
    items: ['Hip & Knee Prosthetics', 'Trauma Plates']
  },
  { 
    title: 'Motor System MD 30', 
    img: '/jasa.jpg',
    items: ['Bone Drilling', 'Precision Motor Control']
  },
  { 
    title: 'Surgical Textiles', 
    img: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600',
    items: ['Disposable Gowns', 'Sterile Drapes']
  },
  { 
    title: 'Infiltration Pumps', 
    img: '/tras.webp',
    items: ['Fluid Management', 'Lipo Infiltration']
  },
  { 
    title: 'Vacuson 60/40', 
    img: '/cuson.jpg',
    items: ['Suction Systems', 'Theatre Vacuum Units']
  }
];

const ProductCategories: React.FC = () => {
  return (
    <section id="products" className="py-24 lg:py-32 bg-gray-50">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block bg-lime text-dark-forest text-xs font-black px-3 py-1 mb-4 uppercase tracking-[0.2em] rounded">
            Specialized Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-dark-forest mb-6 tracking-tight uppercase">Medical Categories</h2>
          <p className="text-gray-500 font-medium">Providing high-performance tools for Bone Transmission, Orthopaedic surgery, and sterile textile management.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <div key={idx} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col h-full border border-gray-100">
              <div className="relative h-64 overflow-hidden">
                {/* Image with very dark overlay */}
                <div className="relative w-full h-full">
                  <img 
                    src={cat.img} 
                    alt={cat.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 brightness-90" 
                  />
                  {/* VERY DARK overlay - increased opacity significantly */}
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-forest/98 via-dark-forest/70 to-dark-forest/40"></div>
                  {/* Extra dark solid layer at bottom for text */}
                  <div className="absolute bottom-0 left-0 right-0 h-2/5 bg-gradient-to-t from-dark-forest to-transparent"></div>
                  {/* Optional subtle pattern for texture */}
                  <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
                </div>
                
                <div className="absolute bottom-6 left-6 right-6 z-10">
                  {/* Text with maximum contrast */}
                  <h3 className="text-white font-black text-xl uppercase tracking-tighter drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                    {cat.title}
                  </h3>
                  {/* Thicker separator */}
                  <div className="w-16 h-1.5 bg-lime mt-4 rounded-full shadow-[0_0_12px_rgba(205,220,57,0.9)]"></div>
                </div>
              </div>
              <div className="p-8 flex-grow flex flex-col justify-between">
                <ul className="space-y-3 mb-8">
                  {cat.items.map((item, i) => (
                    <li key={i} className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center">
                      <div className="w-2 h-2 bg-lime rounded-full mr-3 shadow-[0_0_8px_rgba(205,220,57,0.8)]"></div>
                      {item}
                    </li>
                  ))}
                </ul>
                <button className="flex items-center justify-between w-full text-dark-forest font-black text-xs uppercase tracking-widest border-t border-gray-100 pt-6 group-hover:text-lime transition-colors">
                  Technical Specifications
                  <ArrowUpRight size={20} className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
          {/* Enhanced Call to Action */}
          <div className="bg-dark-forest rounded-3xl p-10 flex flex-col justify-center items-center text-center text-white border-2 border-dashed border-lime/20 relative overflow-hidden group">
            <div className="absolute inset-0 bg-lime/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <h3 className="text-2xl font-black mb-4 uppercase tracking-tighter">Full Catalogue</h3>
            <p className="text-gray-400 text-sm mb-8 leading-relaxed">Download detailed specifications for our entire range of Orthopaedic Implants and Bone Surgery Equipment.</p>
            <button className="bg-white text-dark-forest w-full py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-lime transition-all relative z-10">
              Request Catalog PDF
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductCategories;