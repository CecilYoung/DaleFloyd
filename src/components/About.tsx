import React from 'react';
import { Award, Users, Clock, CheckCircle } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <Clock className="h-8 w-8 text-blue-800" />,
      title: "35+ Years Experience",
      description: "Serving Northeastern Illinois since 1990 with consistent quality and reliability."
    },
    {
      icon: <Award className="h-8 w-8 text-blue-800" />,
      title: "Licensed Professional",
      description: "Fully licensed and insured surveying services meeting all state requirements."
    },
    {
      icon: <Users className="h-8 w-8 text-blue-800" />,
      title: "Trusted by Community",
      description: "Hundreds of satisfied clients across multiple counties in Illinois."
    },
    {
      icon: <CheckCircle className="h-8 w-8 text-blue-800" />,
      title: "Accurate Results",
      description: "Precision surveying using the latest technology and proven methodologies."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            About Dale Floyd Land Surveying L.L.C.
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            For over three decades, Dale Floyd Land Surveying L.L.C. has been the trusted name in professional 
            land surveying services throughout Northeastern Illinois. Our commitment to accuracy, professionalism, 
            and customer satisfaction has made us the preferred choice for property owners, developers, and legal 
            professionals across the region.
          </p>
          <p className="text-lg text-gray-600">
            We pride ourselves on delivering precise, timely, and cost-effective surveying solutions that meet 
            the unique needs of each client. Our extensive experience and deep knowledge of local regulations 
            ensure that every project is completed to the highest standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center p-6 rounded-lg hover:shadow-lg transition-all duration-300 hover:transform hover:scale-105 bg-white border border-gray-100">
              <div className="flex justify-center mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
        
        {/* Additional Visual Element */}
        <div className="mt-16 bg-gradient-to-r from-blue-800 to-green-600 rounded-lg p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Why Choose Dale Floyd Land Surveying?</h3>
          <p className="text-lg opacity-90 max-w-3xl mx-auto">
            With over three decades of experience serving Northeastern Illinois, we combine traditional 
            surveying expertise with modern technology to deliver precise, reliable results for every project.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;