
import React, { useState, useEffect } from 'react';
import { ArrowRight, ShoppingCart, ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1551601651-2a8555f1a136?auto=format&fit=crop&q=80&w=1920',
    title: 'Transforming Healthcare Growth',
    subtitle: 'Leading supplier of single-use drapes, gowns and surgical packs at competitive prices.',
    badge: 'Innovation & Excellence'
  },
  {
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1920',
    title: 'Advanced Surgical Solutions',
    subtitle: 'High-performance motor systems and infiltration pumps for modern clinical needs.',
    badge: 'Precision Engineering'
  },
  {
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=1920',
    title: 'Your Dependable Medical Partner',
    subtitle: 'Supplying affordable, quality-proven medical equipment to private and government hospitals.',
    badge: 'Trusted Nationwide'
  }
];

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  return (
    <section className="relative min-h-screen flex items-center pt-24 lg:pt-32 pb-20 overflow-hidden bg-dark-forest">
      {/* Background Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 scale-105 transition-transform duration-[10000ms]' : 'opacity-0 scale-100'
          }`}
        >
          {/* Deep Sleek Overlays */}
          {/* Base Dark Tint */}
          <div className="absolute inset-0 bg-black/50 z-[5]" />
          {/* Sophisticated Gradient for text legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-dark-forest via-dark-forest/60 to-transparent z-10" />
          {/* Bottom Vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-dark-forest/80 via-transparent to-transparent z-10" />
          
          <img
            src={slide.image}
            alt="Hospital Background"
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      <div className="container mx-auto px-6 lg:px-8 relative z-20">
        <div className="max-w-4xl">
          <div className="overflow-hidden mb-6">
            <span className={`inline-block bg-lime text-dark-forest text-xs font-black px-3 py-1 uppercase tracking-[0.2em] transition-all duration-700 transform ${currentSlide === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
              {slides[currentSlide].badge}
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-white leading-[1.1] mb-8 transition-all duration-700">
            {slides[currentSlide].title.split(' ').map((word, i) => (
              <React.Fragment key={i}>
                {word === 'Growth' ? <span className="text-lime">{word}</span> : word}{' '}
                {i === 1 && <br />}
              </React.Fragment>
            ))}
          </h1>
          
          <p className="text-gray-200 text-lg md:text-xl max-w-2xl mb-12 leading-relaxed h-[60px] font-medium drop-shadow-sm">
            {slides[currentSlide].subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="bg-lime text-dark-forest px-10 py-5 rounded font-black flex items-center justify-center hover:scale-105 transition-all group w-full sm:w-auto shadow-xl">
              Get Started Now
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </button>
            <div className="flex items-center bg-white bg-opacity-10 backdrop-blur-xl p-5 rounded-xl border border-white border-opacity-20 text-white max-w-xs group cursor-pointer hover:bg-opacity-20 transition-all">
              <p className="text-sm font-semibold leading-tight">BEST DISPOSABLE SURGICAL TEXTILES: Premium single-use gowns & packs.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-12 right-12 z-30 flex items-center space-x-6">
        <button 
          onClick={prevSlide}
          className="p-4 border border-white border-opacity-30 rounded-full text-white hover:bg-white hover:text-dark-forest transition-all backdrop-blur-md"
        >
          <ChevronLeft size={24} />
        </button>
        <button 
          onClick={nextSlide}
          className="p-4 border border-white border-opacity-30 rounded-full text-white hover:bg-white hover:text-dark-forest transition-all backdrop-blur-md"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Slide Indicators */}
      <div className="absolute left-12 bottom-12 z-30 flex space-x-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={`h-2 transition-all duration-500 rounded-full ${
              i === currentSlide ? 'w-16 bg-lime shadow-[0_0_15px_rgba(205,220,57,0.5)]' : 'w-6 bg-white bg-opacity-20 hover:bg-opacity-40'
            }`}
          />
        ))}
      </div>

      {/* Floating Elements */}
      <div className="absolute right-0 bottom-32 p-12 hidden xl:block z-30">
        <div className="bg-white p-3 rounded-2xl shadow-2xl animate-bounce">
            <div className="bg-lime p-6 rounded-xl">
                <ShoppingCart className="text-dark-forest" size={32} />
            </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
