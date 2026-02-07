
import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const categories = [
  { 
    title: 'Neuro & Spine Surgery', 
    img: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=600',
    items: ['Specialized Implants', 'Precision Tools']
  },
  { 
    title: 'HighSurg 30', 
    img: 'https://images.unsplash.com/photo-1581594650039-362eaaad610f?auto=format&fit=crop&q=80&w=600',
    items: ['Motor System', 'Surgical Power']
  },
  { 
    title: 'Motor System MD 11', 
    img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=600',
    items: ['Brushless Motor', 'High Performance']
  },
  { 
    title: 'TCM 3000 BL', 
    img: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&q=80&w=600',
    items: ['Control Unit', 'Modular System']
  },
  { 
    title: 'Vacuson 40', 
    img: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600',
    items: ['Suction Pump', 'Reliable Vacuum']
  },
  { 
    title: 'Lipo Infiltration', 
    img: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=600',
    items: ['Fluid Management', 'Pumping System']
  },
  { 
    title: 'Lipo Cart Professional', 
    img: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600',
    items: ['Mobile Unit', 'Integrated Solutions']
  }
];

const ProductCategories: React.FC = () => {
  return (
    <section id="products" className="py-24 lg:py-32 bg-gray-50">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block bg-lime text-dark-forest text-xs font-black px-3 py-1 mb-4 uppercase tracking-[0.2em] rounded">
            Our Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-dark-forest mb-6">Product Categories</h2>
          <p className="text-gray-500 font-medium">Explore our premium selection of medical equipment and orthopaedic solutions.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((cat, idx) => (
            <div key={idx} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col h-full border border-gray-100">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={cat.img} 
                  alt={cat.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-forest/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                   <h3 className="text-white font-bold text-lg">{cat.title}</h3>
                </div>
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between">
                <ul className="space-y-2 mb-6">
                  {cat.items.map((item, i) => (
                    <li key={i} className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center">
                      <div className="w-1.5 h-1.5 bg-lime rounded-full mr-2"></div>
                      {item}
                    </li>
                  ))}
                </ul>
                <button className="flex items-center justify-between w-full text-dark-forest font-bold text-sm border-t border-gray-50 pt-4 group-hover:text-lime transition-colors">
                  View Details
                  <ArrowUpRight size={18} />
                </button>
              </div>
            </div>
          ))}
          {/* Call to action card */}
          <div className="bg-dark-forest rounded-2xl p-8 flex flex-col justify-center items-center text-center text-white border-2 border-dashed border-lime/30">
            <h3 className="text-2xl font-bold mb-4">Request Full Catalogue</h3>
            <p className="text-gray-400 text-sm mb-6">Get detailed specifications for our entire range of medical solutions.</p>
            <button className="bg-lime text-dark-forest w-full py-4 rounded-xl font-bold hover:bg-opacity-90 transition-all">
              Download PDF
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductCategories;
