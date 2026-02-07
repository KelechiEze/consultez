
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Partners from './components/Partners';
import AboutUs from './components/AboutUs';
import ProductCategories from './components/ProductCategories';
import SpecializedSurgical from './components/SpecializedSurgical';
import SuccessJourney from './components/SuccessJourney';
import NationwideNetwork from './components/NationwideNetwork';
import Testimonials from './components/Testimonials';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Partners />
        <AboutUs />
        <ProductCategories />
        <SpecializedSurgical />
        <SuccessJourney />
        <NationwideNetwork />
        <Testimonials />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
};

export default App;
