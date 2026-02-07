
import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const ContactForm: React.FC = () => {
  return (
    <section id="contact" className="py-24 lg:py-32 bg-gray-50">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3">
            <span className="inline-block bg-lime text-dark-forest text-xs font-black px-3 py-1 mb-4 uppercase tracking-[0.2em] rounded">
              Quote
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-dark-forest leading-tight mb-8">Get In Touch</h2>
            <p className="text-gray-500 mb-10 leading-relaxed">
              Have questions about our medical equipment or surgical textiles? Our team is ready to provide you with the information you need.
            </p>

            <div className="space-y-6">
                <div className="flex items-start space-x-4">
                    <div className="bg-dark-forest p-3 rounded-lg text-lime">
                        <Phone size={20} />
                    </div>
                    <div>
                        <p className="font-bold text-dark-forest">Phone</p>
                        <p className="text-gray-500 text-sm">+234 9130917332</p>
                    </div>
                </div>
                <div className="flex items-start space-x-4">
                    <div className="bg-dark-forest p-3 rounded-lg text-lime">
                        <Mail size={20} />
                    </div>
                    <div>
                        <p className="font-bold text-dark-forest">Email</p>
                        <p className="text-gray-500 text-sm">enquiries@convertualinterlogic.com</p>
                    </div>
                </div>
                <div className="flex items-start space-x-4">
                    <div className="bg-dark-forest p-3 rounded-lg text-lime">
                        <MapPin size={20} />
                    </div>
                    <div>
                        <p className="font-bold text-dark-forest">Location</p>
                        <p className="text-gray-500 text-sm">15, Ramat Crescent Ogudu G.R.A Lagos, Nigeria</p>
                    </div>
                </div>
            </div>
          </div>

          <div className="lg:w-2/3">
            <div className="bg-white p-10 rounded-3xl shadow-xl">
                <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col space-y-2">
                        <label className="text-xs font-black uppercase text-gray-400">Name</label>
                        <input type="text" className="bg-gray-50 border-0 p-4 rounded-xl focus:ring-2 focus:ring-lime transition-all outline-none" placeholder="Your Name" />
                    </div>
                    <div className="flex flex-col space-y-2">
                        <label className="text-xs font-black uppercase text-gray-400">Phone</label>
                        <input type="tel" className="bg-gray-50 border-0 p-4 rounded-xl focus:ring-2 focus:ring-lime transition-all outline-none" placeholder="Phone Number" />
                    </div>
                    <div className="flex flex-col space-y-2">
                        <label className="text-xs font-black uppercase text-gray-400">E-mail</label>
                        <input type="email" className="bg-gray-50 border-0 p-4 rounded-xl focus:ring-2 focus:ring-lime transition-all outline-none" placeholder="Email Address" />
                    </div>
                    <div className="flex flex-col space-y-2">
                        <label className="text-xs font-black uppercase text-gray-400">Subject</label>
                        <input type="text" className="bg-gray-50 border-0 p-4 rounded-xl focus:ring-2 focus:ring-lime transition-all outline-none" placeholder="Inquiry Type" />
                    </div>
                    <div className="flex flex-col space-y-2 md:col-span-2">
                        <label className="text-xs font-black uppercase text-gray-400">Message</label>
                        <textarea rows={4} className="bg-gray-50 border-0 p-4 rounded-xl focus:ring-2 focus:ring-lime transition-all outline-none" placeholder="Write your message here..."></textarea>
                    </div>
                    <div className="md:col-span-2 pt-4">
                        <button className="bg-dark-forest text-white w-full py-5 rounded-xl font-bold text-lg hover:bg-opacity-90 transition-all">
                            Send Message Now
                        </button>
                    </div>
                </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
