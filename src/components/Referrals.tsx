import React from 'react';
import { Star, Quote, Users } from 'lucide-react';

const Referrals = () => {
  const testimonials = [
    {
      name: "Robert Johnson",
      role: "Property Developer",
      content: "Dale Floyd Land Surveying provided exceptional service for our residential development project. Their attention to detail and professionalism made the entire process seamless.",
      rating: 5
    },
    {
      name: "Sarah Mitchell",
      role: "Homeowner",
      content: "I needed a boundary survey for my property in Kane County. The team was professional, prompt, and provided clear documentation. Highly recommended!",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Real Estate Attorney",
      content: "We've worked with Dale Floyd Land Surveying on numerous transactions. Their ALTA surveys are always thorough and delivered on time. Excellent partnership.",
      rating: 5
    }
  ];

  return (
    <section id="referrals" className="py-20 bg-blue-50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Client Testimonials
          </h2>
          <p className="text-lg text-gray-600">
            Don't just take our word for it. Here's what our satisfied clients have to say about our services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105 border-l-4 border-blue-600">
              <div className="flex items-center mb-4">
                <Quote className="h-6 w-6 text-blue-800 mr-2" />
                <div className="flex">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-gray-600 mb-4 italic">
                "{testimonial.content}"
              </p>
              <div>
                <p className="font-semibold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-green-600 to-blue-800 rounded-lg shadow-lg p-8 text-center text-white">
          <Users className="h-12 w-12 text-white mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-white mb-4">
            Refer a Friend
          </h3>
          <p className="text-lg text-white opacity-90 mb-6">
            Your referrals are the highest compliment we can receive. If you know someone who needs 
            professional land surveying services, we'd be honored to help them too.
          </p>
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-white text-blue-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-200 transform hover:scale-105"
          >
            Contact Us for Referrals
          </button>
        </div>
      </div>
    </section>
  );
};

export default Referrals;