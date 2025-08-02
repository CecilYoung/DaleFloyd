import React from 'react';
import { Map, Home, Building, Compass, FileText, Trees } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Map className="h-8 w-8 text-green-600" />,
      title: "Boundary Surveys",
      description: "Precise property boundary determination and marking for residential and commercial properties."
    },
    {
      icon: <Home className="h-8 w-8 text-green-600" />,
      title: "Residential Surveys",
      description: "Complete surveying services for home purchases, refinancing, and property improvements."
    },
    {
      icon: <Building className="h-8 w-8 text-green-600" />,
      title: "Commercial Surveys",
      description: "Professional surveying for commercial developments, office buildings, and industrial sites."
    },
    {
      icon: <Compass className="h-8 w-8 text-green-600" />,
      title: "Topographic Surveys",
      description: "Detailed elevation and terrain mapping for construction and engineering projects."
    },
    {
      icon: <FileText className="h-8 w-8 text-green-600" />,
      title: "ALTA/NSPS Surveys",
      description: "Comprehensive surveys meeting American Land Title Association standards."
    },
    {
      icon: <Trees className="h-8 w-8 text-green-600" />,
      title: "Subdivision Platting",
      description: "Professional platting services for land development and subdivision projects."
    }
  ];

  const counties = [
    "Kane County",
    "DuPage County", 
    "DeKalb County",
    "Kendall County",
    "Will County",
    "McHenry County"
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Our Services
          </h2>
          <p className="text-lg text-gray-600">
            We provide comprehensive land surveying services throughout Northeastern Illinois, 
            ensuring accuracy and professionalism in every project.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105 border-l-4 border-green-600">
              <div className="flex items-center mb-4">
                {service.icon}
                <h3 className="text-xl font-semibold text-gray-900 ml-3">
                  {service.title}
                </h3>
              </div>
              <p className="text-gray-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-100">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Service Areas
          </h3>
          <p className="text-lg text-gray-600 text-center mb-8">
            We proudly serve clients throughout the following counties in Northeastern Illinois:
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {counties.map((county, index) => (
              <div key={index} className="text-center p-4 bg-gradient-to-br from-blue-50 to-green-50 rounded-lg hover:shadow-md transition-shadow duration-300">
                <span className="font-semibold text-gray-900">{county}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;