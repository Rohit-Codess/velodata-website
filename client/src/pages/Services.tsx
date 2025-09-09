import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Database, BarChart3, PieChart, Activity, Zap, Brain, Cpu, Network } from 'lucide-react';
import { Link } from 'react-router-dom';
import ServiceCard from '../components/service/ServiceCard';
import { services } from '../data';

const Services: React.FC = () => {
  const serviceFeatures = {
    'big-data': [
      'Advanced Analytics & Reporting',
      'Real-time Data Processing',
      'Predictive Modeling',
      'Data Visualization Dashboards',
      'Machine Learning Integration',
    ],
    'permanent-hiring': [
      'Executive Search',
      'Comprehensive Candidate Screening',
      'Skills Assessment',
      'Cultural Fit Evaluation',
      'Post-placement Support',
    ],
    'contract-staffing': [
      'Project-based Recruitment',
      'Flexible Contract Terms',
      'Rapid Deployment',
      'Specialized Skill Matching',
      'Compliance Management',
    ],
    'statutory-compliance': [
      'Legal Compliance Auditing',
      'Policy Documentation',
      'Regulatory Updates',
      'Risk Assessment',
      'Training & Implementation',
    ],
    'background-verification': [
      'Employment History Verification',
      'Educational Background Checks',
      'Criminal Background Screening',
      'Reference Verification',
      'Identity Verification',
    ],
    'hr-outsourcing': [
      'Payroll Management',
      'Benefits Administration',
      'Employee Relations',
      'Performance Management',
      'HR Policy Development',
    ],
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-35 md:py-55 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="/Images/service/service-hero.jpeg" 
            alt="Our Services"
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          />
          {/* <div className="absolute inset-0 bg-gradient-to-br from-blue-50/80 to-indigo-100/80"></div> */}
        </div>

        {/* Background Data Network */}
        <div className="absolute inset-0 opacity-10">
          <motion.div
            animate={{ y: [-25, 25, -25], rotate: [0, 180, 360] }}
            transition={{ duration: 20, repeat: Infinity }}
            className="absolute top-16 left-16 w-20 h-20 bg-blue-200 rounded-xl flex items-center justify-center"
          >
            <Database className="w-10 h-10 text-blue-600" />
          </motion.div>
          
          <motion.div
            animate={{ x: [-15, 15, -15], y: [10, -10, 10] }}
            transition={{ duration: 12, repeat: Infinity }}
            className="absolute top-32 right-24 w-16 h-16 bg-green-200 rounded-lg flex items-center justify-center"
          >
            <BarChart3 className="w-8 h-8 text-green-600" />
          </motion.div>
          
          <motion.div
            animate={{ rotate: [0, -360, 0], scale: [1, 1.3, 1] }}
            transition={{ duration: 18, repeat: Infinity }}
            className="absolute bottom-24 left-32 w-18 h-18 bg-purple-200 rounded-xl flex items-center justify-center"
          >
            <PieChart className="w-9 h-9 text-purple-600" />
          </motion.div>

          <motion.div
            animate={{ y: [-10, 10, -10], opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute bottom-40 right-20 w-14 h-14 bg-orange-200 rounded-full flex items-center justify-center"
          >
            <Activity className="w-7 h-7 text-orange-600" />
          </motion.div>

          <motion.div
            animate={{ rotate: [0, 360], scale: [0.8, 1.2, 0.8] }}
            transition={{ duration: 15, repeat: Infinity }}
            className="absolute top-48 left-1/2 w-12 h-12 bg-yellow-200 rounded-lg flex items-center justify-center"
          >
            <Zap className="w-6 h-6 text-yellow-600" />
          </motion.div>

          <motion.div
            animate={{ y: [20, -20, 20], x: [5, -5, 5] }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute bottom-16 left-1/3 w-16 h-16 bg-cyan-200 rounded-xl flex items-center justify-center"
          >
            <Brain className="w-8 h-8 text-cyan-600" />
          </motion.div>

          <motion.div
            animate={{ rotate: [0, 270, 360], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 14, repeat: Infinity }}
            className="absolute top-20 right-1/3 w-14 h-14 bg-pink-200 rounded-full flex items-center justify-center"
          >
            <Cpu className="w-7 h-7 text-pink-600" />
          </motion.div>

          <motion.div
            animate={{ scale: [1, 1.5, 1], y: [-8, 8, -8] }}
            transition={{ duration: 16, repeat: Infinity }}
            className="absolute bottom-32 right-1/3 w-12 h-12 bg-indigo-200 rounded-lg flex items-center justify-center"
          >
            <Network className="w-6 h-6 text-indigo-600" />
          </motion.div>

          {/* Connecting Lines */}
          <svg className="absolute inset-0 w-full h-full opacity-20">
            <motion.line
              x1="20%" y1="30%" x2="80%" y2="70%"
              stroke="url(#gradient1)"
              strokeWidth="2"
              strokeDasharray="5,5"
              animate={{ strokeDashoffset: [0, -10] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.line
              x1="70%" y1="20%" x2="30%" y2="80%"
              stroke="url(#gradient2)"
              strokeWidth="2"
              strokeDasharray="3,7"
              animate={{ strokeDashoffset: [0, -10] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <defs>
              <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#8B5CF6" />
              </linearGradient>
              <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#10B981" />
                <stop offset="100%" stopColor="#F59E0B" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 max-w-2xl text-left"
          >
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Our <span className="text-blue-600">Services</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Comprehensive recruitment and data analytics solutions designed to empower your business 
              with the right talent and insights for sustainable growth.
            </p>
          </motion.div>
        </div> */}
      </section>

      {/* Services Overview */}
      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What We Offer</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From talent acquisition to data analytics, we provide end-to-end solutions 
              that drive business success and operational excellence.
            </p>
          </motion.div>

          {/* Desktop Grid */}
          <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>

          {/* Mobile Horizontal Scroll */}
          <div className="md:hidden">
            <div className="flex space-x-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
              {services.map((service, index) => (
                <div key={service.id} className="flex-none w-80 snap-center">
                  <ServiceCard service={service} index={index} />
                </div>
              ))}
            </div>
            {/* Scroll indicator */}
            <div className="flex justify-center mt-4 space-x-2">
              {services.map((_, index) => (
                <div
                  key={index}
                  className="w-2 h-2 bg-gray-300 rounded-full opacity-50"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Service Sections */}
      {services.map((service, serviceIndex) => (
        <section
          key={service.id}
          className={serviceIndex % 2 === 0 ? 'py-20 bg-gray-50' : 'py-20 bg-white'}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: serviceIndex % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className={serviceIndex % 2 === 0 ? 'order-1' : 'order-2'}
              >
                <div className={`w-20 h-20 rounded-xl ${service.color} flex items-center justify-center mb-6`}>
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                    <span className="text-2xl">
                      {service.icon === 'BarChart3' && '📊'}
                      {service.icon === 'Users' && '👥'}
                      {service.icon === 'UserCheck' && '✅'}
                      {service.icon === 'Shield' && '🛡️'}
                      {service.icon === 'Search' && '🔍'}
                      {service.icon === 'Building2' && '🏢'}
                    </span>
                  </div>
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                
                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-900 mb-3">Key Features:</h4>
                  {serviceFeatures[service.id as keyof typeof serviceFeatures]?.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center space-x-3"
                    >
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: serviceIndex % 2 === 0 ? 30 : -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className={serviceIndex % 2 === 0 ? 'order-2' : 'order-1'}
              >
                <div className="rounded-2xl overflow-hidden aspect-square relative">
                  <img 
                    src={`/Images/service/service${serviceIndex + 1}.jpeg`}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                  {/* Image Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                  
                  {/* Overlay Content */}
                  <div className="absolute bottom-8 left-8 right-8 text-white">
                    <div className="bg-black/60 backdrop-blur-sm rounded-lg p-4">
                      <div className="flex items-center space-x-3 mb-2">
                        <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                          {service.icon === 'BarChart3' && <BarChart3 className="w-5 h-5 text-blue-600" />}
                          {service.icon === 'Users' && <span className="text-lg">👥</span>}
                          {service.icon === 'UserCheck' && <span className="text-lg">✅</span>}
                          {service.icon === 'Shield' && <span className="text-lg">🛡️</span>}
                          {service.icon === 'Search' && <span className="text-lg">🔍</span>}
                          {service.icon === 'Building2' && <span className="text-lg">🏢</span>}
                        </div>
                        <h4 className="text-xl font-semibold">{service.title}</h4>
                      </div>
                      <p className="text-sm text-gray-200">Professional {service.title.toLowerCase()} solutions</p>
                    </div>
                  </div>
                  
                  {/* Floating Data Elements */}
                  <motion.div
                    animate={{ y: [-5, 5, -5], rotate: [0, 180, 360] }}
                    transition={{ duration: 8, repeat: Infinity }}
                    className="absolute top-4 right-4 w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center"
                  >
                    <Activity className="w-5 h-5 text-yellow-800" />
                  </motion.div>
                  
                  <motion.div
                    animate={{ x: [-3, 3, -3], scale: [1, 1.2, 1] }}
                    transition={{ duration: 6, repeat: Infinity }}
                    className="absolute bottom-4 left-4 w-8 h-8 bg-green-400 rounded-lg flex items-center justify-center"
                  >
                    <Zap className="w-4 h-4 text-green-800" />
                  </motion.div>
                  
                  <motion.div
                    animate={{ rotate: [0, -360], opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 12, repeat: Infinity }}
                    className="absolute top-1/2 right-2 w-6 h-6 bg-purple-400 rounded-full flex items-center justify-center"
                  >
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      ))}

      {/* Why Choose Our Services */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">Why Choose Velodata Services?</h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Experience the difference with our proven track record and commitment to excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Proven Expertise',
                description: 'Over 4 years of industry experience with 50+ successful client partnerships',
                icon: <Database className="w-8 h-8 text-blue-600" />,
              },
              {
                title: 'Data-Driven Approach',
                description: 'Leveraging advanced analytics and AI to deliver optimal recruitment outcomes',
                icon: <BarChart3 className="w-8 h-8 text-green-600" />,
              },
              {
                title: '24/7 Support',
                description: 'Dedicated account managers providing round-the-clock assistance and guidance',
                icon: <Activity className="w-8 h-8 text-purple-600" />,
              },
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <motion.div 
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
                  className="w-16 h-16 bg-white rounded-full mx-auto mb-4 flex items-center justify-center"
                >
                  {benefit.icon}
                </motion.div>
                <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
                <p className="text-blue-100">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Ready to Transform Your Business?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Let's discuss how our services can help you achieve your goals and drive sustainable growth.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center">
              <Link
                to="/contact"
                className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center space-x-2 group"
              >
                <span>Get Started Today</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
              <Link
                to="/about"
                className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition-colors duration-200"
              >
                Learn More About Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;
