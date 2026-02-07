
import React from 'react';

const Partners: React.FC = () => {
  const brands = [
    { name: 'Nouvag', country: 'Switzerland' },
    { name: 'Medical Devices', country: 'Germany' },
    { name: 'Surgical Textile Co', country: 'UK' },
    { name: 'Orthopaedic Tech', country: 'USA' },
    { name: 'MedPlus', country: 'France' },
  ];

  return (
    <section className="py-12 bg-gray-50 border-b border-gray-100">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="lg:w-1/4">
            <h3 className="text-dark-forest font-black text-sm uppercase tracking-[0.2em]">
              Our Reputable <br /> Partners
            </h3>
          </div>
          <div className="lg:w-3/4 flex flex-wrap justify-center lg:justify-between items-center gap-8 lg:gap-4 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
            {brands.map((brand, idx) => (
              <div key={idx} className="flex flex-col items-center group cursor-pointer">
                <div className="text-2xl font-black text-dark-forest tracking-tighter group-hover:text-lime transition-colors">
                  {brand.name}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                  {brand.country}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;
