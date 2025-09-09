import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Clock, Facebook, Instagram, Linkedin, Youtube, MessageCircle } from 'lucide-react';
import { contactInfo, socialLinks } from '../../data';

const Footer: React.FC = () => {
  const iconMap = {
    Facebook,
    Instagram,
    Linkedin,
    Youtube,
    MessageCircle,
  };

  return (
    <footer className="bg-slate-900 text-white">
      {/* Newsletter Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-700 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between">
            <div className="text-center lg:text-left mb-4 lg:mb-0">
              <h3 className="text-xl font-semibold mb-2">
                Be the first to apply and take the lead in the competition by
              </h3>
              <p className="text-blue-100">
                getting daily job alerts sent directly to your inbox.
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="bg-white rounded-lg px-3 py-2 text-black">
                <span className="text-sm">📧 We promise not spam.</span>
              </div>
              <Link
                to="/contact"
                className="bg-cyan-400 text-slate-900 px-8 py-2 rounded-lg font-semibold hover:bg-cyan-300 transition-colors duration-200"
              >
                Follow Us
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Get In Touch */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Get In Touch</h3>
              <div className="space-y-3">
                <div className="flex items-start space-x-2">
                  <Clock className="w-4 h-4 mt-1 text-blue-400" />
                  <span className="text-sm text-gray-300">{contactInfo.hours}</span>
                </div>
                <div className="flex items-start space-x-2">
                  <MapPin className="w-4 h-4 mt-1 text-blue-400" />
                  <span className="text-sm text-gray-300">{contactInfo.address}</span>
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-2">Support Email</p>
                  <div className="flex items-center space-x-2">
                    <Mail className="w-4 h-4 text-blue-400" />
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="text-sm text-white hover:text-blue-400 transition-colors"
                    >
                      {contactInfo.email}
                    </a>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-3">Social Media</p>
                  <div className="flex space-x-3">
                    {socialLinks.map((social) => {
                      const IconComponent = iconMap[social.icon as keyof typeof iconMap];
                      return (
                        <a
                          key={social.id}
                          href={social.url}
                          className="w-8 h-8 bg-gray-700 rounded flex items-center justify-center hover:bg-blue-600 transition-colors duration-200"
                          aria-label={social.name}
                        >
                          <IconComponent className="w-4 h-4" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Our Services */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Our Services</h3>
              <ul className="space-y-2">
                <li><Link to="/services" className="text-sm text-gray-300 hover:text-white transition-colors">Permanent Hiring</Link></li>
                <li><Link to="/services" className="text-sm text-gray-300 hover:text-white transition-colors">Contract Staffing</Link></li>
                <li><Link to="/services" className="text-sm text-gray-300 hover:text-white transition-colors">Big Data Analytics</Link></li>
                <li><Link to="/services" className="text-sm text-gray-300 hover:text-white transition-colors">Statutory Compliance</Link></li>
                <li><Link to="/services" className="text-sm text-gray-300 hover:text-white transition-colors">Background Verification</Link></li>
                <li><Link to="/services" className="text-sm text-gray-300 hover:text-white transition-colors">HR Outsourcing</Link></li>
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link to="/" className="text-sm text-gray-300 hover:text-white transition-colors">Home</Link></li>
                <li><Link to="/about" className="text-sm text-gray-300 hover:text-white transition-colors">About Us</Link></li>
                <li><Link to="/faq" className="text-sm text-gray-300 hover:text-white transition-colors">FAQ/Policies</Link></li>
                <li><Link to="/careers" className="text-sm text-gray-300 hover:text-white transition-colors">Testimonials</Link></li>
                <li><Link to="/contact" className="text-sm text-gray-300 hover:text-white transition-colors">Contact Us</Link></li>
                <li><Link to="/careers" className="text-sm text-gray-300 hover:text-white transition-colors">Talent Basket</Link></li>
              </ul>
            </div>

            {/* Need Help Hiring */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Need Help Hiring?</h3>
              <p className="text-sm text-gray-300 mb-4">
                Get in touch with our support team and get expert help to find that perfect candidate.
                <Link to="/contact" className="text-blue-400 hover:text-blue-300 ml-1">
                  Contact Now
                </Link>
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center space-x-2 bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200"
              >
                <Mail className="w-4 h-4" />
                <span>Submit Requirement</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
