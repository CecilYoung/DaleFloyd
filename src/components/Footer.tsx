import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <MapPin className="h-8 w-8 text-blue-400" />
              <div>
                <h3 className="text-xl font-bold">Dale Floyd</h3>
                <p className="text-blue-400 font-medium">Land Surveying L.L.C.</p>
              </div>
            </div>
            <p className="text-gray-300 mb-4">
              Providing accurate and proficient land surveying services in Northeastern Illinois since 1990.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-blue-400" />
                <span className="text-gray-300">(630) 232-7800</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-blue-400" />
                <span className="text-gray-300">info@dalefloydlandsurveying.com</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Boundary Surveys</li>
              <li>Residential Surveys</li>
              <li>Commercial Surveys</li>
              <li>Topographic Surveys</li>
              <li>ALTA/NSPS Surveys</li>
              <li>Subdivision Platting</li>
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Service Areas</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Kane County</li>
              <li>DuPage County</li>
              <li>DeKalb County</li>
              <li>Kendall County</li>
              <li>Will County</li>
              <li>McHenry County</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300">
            © {currentYear} Dale Floyd Land Surveying L.L.C. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;