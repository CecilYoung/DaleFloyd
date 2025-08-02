import React from 'react';
import { MapPin, Phone, Mail, Compass } from 'lucide-react';

const Hero = () => {
  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="pt-16 bg-gradient-to-br from-blue-50 to-green-50 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-10">
        <img 
          src="/Land Surveyors Tool.jpg" 
          alt="Land Surveying Equipment" 
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 opacity-20">
        <Compass className="h-32 w-32 text-blue-800 animate-pulse" />
      </div>
      
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Professional Land Surveying Services
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8">
            Providing accurate and proficient land surveying services in 
            <span className="font-semibold text-blue-800"> Northeastern Illinois since 1990</span>
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-12">
            <div className="flex items-center space-x-2 text-gray-700">
              <MapPin className="h-5 w-5 text-blue-800" />
              <span>Geneva, Illinois</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-700">
              <Phone className="h-5 w-5 text-blue-800" />
              <span>(630) 232-7800</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-700">
              <Mail className="h-5 w-5 text-blue-800" />
              <span>info@dalefloydlandsurveying.com</span>
            </div>
          </div>
          <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
            <button
              onClick={scrollToContact}
              className="w-full sm:w-auto bg-blue-800 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-900 transition-colors duration-200"
            >
              Get a Quote
            </button>
            <button
              onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto border-2 border-blue-800 text-blue-800 px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 hover:text-white transition-colors duration-200"
            >
              Our Services
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;