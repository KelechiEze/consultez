
import React from 'react';
import { ArrowUpRight, Cpu, Activity, Zap, Clipboard, ShieldCheck } from 'lucide-react';

const products = [
  { id: '03', name: 'Neuro & Spine Surgery', category: 'Medical Speciality', img: 'https://picsum.photos/id/105/400/500', icon: <Cpu className="text-lime" /> },
  { id: '01', name: 'HighSurg 30', category: 'Motor System', img: 'https://picsum.photos/id/104/400/500', icon: <Activity className="text-lime" /> },
  { id: '02', name: 'Lipo Infiltration', category: 'Infiltration Pumps', img: 'https://picsum.photos/id/103/400/500', icon: <Zap className="text-lime" /> },
];

const Products: React.FC = () => {
  return (
    <section id="products" className="py-24 lg:py-32 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="inline-block bg-lime text-dark-forest text-xs font-black px-3 py-1 mb-4 uppercase tracking-[0.2em] rounded">
              Service Area
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-dark-forest leading-tight">
              Empowering Your Brand <br /> Innovative Solutions
            </h2>
          </div>
          <button className="bg-lime text-dark-forest px-6 py-3 rounded-full font-bold flex items-center hover:bg-opacity-80 transition-all">
            All Services
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((p) => (
            <div key={p.id} className="group relative bg-white h-[450px] overflow-hidden rounded-2xl shadow-sm hover:shadow-2xl transition-all">
              <div className="absolute inset-0 flex">
                <div className="w-1/2 bg-dark-forest p-8 flex flex-col justify-between h-full relative z-20">
                    <div className="mb-4">{p.icon}</div>
                    <div>
                        <span className="text-lime text-xs font-bold mb-2 block">{p.id}</span>
                        <h3 className="text-white text-2xl font-bold leading-tight mb-4">{p.name}</h3>
                        <p className="text-gray-400 text-xs uppercase tracking-widest">{p.category}</p>
                    </div>
                </div>
                <div className="w-1/2 h-full overflow-hidden">
                    <img 
                        src={p.img} 
                        alt={p.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                    />
                </div>
              </div>
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="bg-dark-forest/80 backdrop-blur-sm p-4 rounded-full text-lime border border-lime/30">
                    <ArrowUpRight size={24} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
                { name: 'DP30', count: 'Premium' },
                { name: 'TCM 3000 BL', count: 'Reliable' },
                { name: 'Vacuson 40', count: 'Advanced' },
                { name: 'MD 11', count: 'Precision' }
            ].map((item, idx) => (
                <div key={idx} className="text-center p-6 border-r last:border-0 border-gray-200">
                    <p className="text-2xl font-black text-dark-forest">{item.name}</p>
                    <p className="text-xs text-gray-500 uppercase tracking-widest font-bold mt-2">{item.count}</p>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
