
import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 lg:py-32 bg-dark-forest text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 p-20 opacity-10">
            <Quote size={200} />
        </div>
      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block bg-lime text-dark-forest text-xs font-black px-3 py-1 mb-4 uppercase tracking-[0.2em] rounded">
            Testimonial
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6">WHAT OUR CLIENT’S SAY</h2>
          <p className="text-gray-400">Discover why leading medical institutions in Nigeria trust Convertual Interlogic for their surgical needs.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
                <div key={item} className="bg-white bg-opacity-5 p-8 rounded-2xl border border-white border-opacity-10 backdrop-blur-sm">
                    <div className="flex space-x-1 mb-6">
                        {[1, 2, 3, 4, 5].map(s => <Star key={s} size={16} className="fill-lime text-lime" />)}
                    </div>
                    <p className="text-gray-300 italic mb-8 leading-relaxed">
                        "The quality of the surgical textiles we received was unparalleled. Their service is efficient, and the delivery was right on schedule. Truly a dependable partner in Nigerian healthcare."
                    </p>
                    <div className="flex items-center space-x-4">
                        <img src={`https://picsum.photos/id/${60+item}/100/100`} alt="Doctor" className="w-12 h-12 rounded-full grayscale" />
                        <div>
                            <p className="font-bold text-lime">Dr. Olumide K.</p>
                            <p className="text-xs text-gray-400 uppercase tracking-widest">Medical Director, Lagos General</p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
