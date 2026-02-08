
import React, { useState, useEffect } from 'react';
import { ArrowRight, ShoppingCart, ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=1920', // Orthopedic Surgery Focus
    title: 'Advanced Orthopaedic Solutions',
    subtitle: 'Nigeria’s leading distributor of high-precision Orthopaedic Implants and specialized surgical textiles.',
    badge: 'Precision Implants'
  },
  {
    image: '/jash.jpg', // Surgical Textile/Lab focus
    title: 'Premium Surgical Textiles',
    subtitle: 'Supplying top-tier disposable drapes, gowns, and surgical packs to Nigeria’s top medical institutions.',
    badge: 'Disposable Excellence'
  },
  {
    image: '', // High Tech Medical Motor focus
    title: 'Surgical Power Systems',
    subtitle: 'Representing reputable international manufacturers of motor systems, MD 30, and high-performance pumps.',
    badge: 'Motor System MD 30'
  }
];

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  return (
    <section className="relative min-h-screen flex items-center pt-36 md:pt-48 lg:pt-64 pb-24 overflow-hidden bg-dark-forest">
      {/* Background Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 scale-105 transition-transform duration-[12000ms]' : 'opacity-0 scale-100'
          }`}
        >
          {/* Enhanced Sleek Overlays */}
          <div className="absolute inset-0 bg-black/60 z-[5]" />
          <div className="absolute inset-0 bg-gradient-to-r from-dark-forest via-dark-forest/70 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-forest via-transparent to-transparent z-10" />
          
          <img
            src={slide.image}
            alt="Medical Professional Background"
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      <div className="container mx-auto px-6 lg:px-8 relative z-20">
        <div className="max-w-4xl">
          <div className="overflow-hidden mb-8">
            <span className={`inline-block bg-lime text-dark-forest text-[11px] font-black px-5 py-2 uppercase tracking-[0.4em] transition-all duration-1000 transform rounded-full shadow-2xl ${currentSlide === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
              {slides[currentSlide].badge}
            </span>
          </div>
          
          <h1 className="text-6xl md:text-8xl lg:text-[7rem] font-black text-white leading-[0.9] mb-10 transition-all duration-700 tracking-tighter">
            {slides[currentSlide].title.split(' ').map((word, i) => (
              <React.Fragment key={i}>
                {['Solutions', 'Textiles', 'Systems'].includes(word) ? <span className="text-lime">{word}</span> : word}{' '}
                {i === 1 && <br className="hidden md:block" />}
              </React.Fragment>
            ))}
          </h1>
          
          <p className="text-gray-200 text-xl md:text-2xl max-w-2xl mb-14 leading-relaxed font-medium drop-shadow-2xl opacity-90 tracking-tight">
            {slides[currentSlide].subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center space-y-6 sm:space-y-0 sm:space-x-8">
            <button className="bg-lime text-dark-forest px-14 py-6 rounded-2xl font-black text-xs uppercase tracking-[0.3em] flex items-center justify-center hover:scale-105 transition-all group w-full sm:w-auto shadow-[0_20px_40px_rgba(205,220,57,0.3)]">
              Explore Portfolio
              <ArrowRight className="ml-4 group-hover:translate-x-2 transition-transform" size={24} />
            </button>
            <div className="flex items-center bg-white/5 backdrop-blur-3xl p-6 rounded-[2rem] border border-white/10 text-white max-w-sm group cursor-pointer hover:bg-white/10 transition-all shadow-2xl">
              <div className="mr-5 p-4 bg-lime/20 rounded-2xl shadow-inner">
                 <ShoppingCart size={28} className="text-lime" />
              </div>
              <p className="text-[11px] font-black leading-tight uppercase tracking-[0.15em] opacity-80">
                Premium Surgical Packs & Disposable Textiles Available Nationwide.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-16 right-16 z-30 flex items-center space-x-6">
        <button 
          onClick={prevSlide}
          className="p-5 border border-white/20 rounded-3xl text-white hover:bg-lime hover:text-dark-forest hover:border-lime transition-all backdrop-blur-xl shadow-2xl group"
        >
          <ChevronLeft size={32} className="group-hover:-translate-x-1 transition-transform" />
        </button>
        <button 
          onClick={nextSlide}
          className="p-5 border border-white/20 rounded-3xl text-white hover:bg-lime hover:text-dark-forest hover:border-lime transition-all backdrop-blur-xl shadow-2xl group"
        >
          <ChevronRight size={32} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Slide Indicators */}
      <div className="absolute left-16 bottom-16 z-30 flex items-end space-x-4">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={`transition-all duration-1000 rounded-full ${
              i === currentSlide ? 'w-24 h-2.5 bg-lime shadow-[0_0_30px_rgba(205,220,57,0.8)]' : 'w-4 h-4 bg-white/10 hover:bg-white/30'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
