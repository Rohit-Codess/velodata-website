import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, Users, Globe, Database, Heart, Target, Lightbulb } from 'lucide-react';
import { Link } from 'react-router-dom';
import Hero from '../components/home/Hero';
import ServiceCard from '../components/service/ServiceCard';
import TestimonialCard from '../components/testimonial/TestimonialCard';
import Accordion from '../components/faq/Accordion';
import { services, testimonials, faqs, companies, whyChooseUsPoints, talentHiringPoints } from '../data';

const iconMap = {
  TrendingUp,
  Users,
  Globe,
  Database,
  Heart,
  Target,
  Lightbulb,
};

const Home: React.FC = () => {
  const companiesScrollRef = useRef<HTMLDivElement>(null);
  const servicesScrollRef = useRef<HTMLDivElement>(null);
  const testimonialsScrollRef = useRef<HTMLDivElement>(null);
  const mobileCompaniesScrollRef = useRef<HTMLDivElement>(null);
  const mobileServicesScrollRef = useRef<HTMLDivElement>(null);
  const mobileTestimonialsScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const createInfiniteScroll = (ref: React.RefObject<HTMLDivElement | null>, speed: number = 1) => {
      const element = ref.current;
      if (!element) return;

      let scrollAmount = 0;
      const scrollStep = speed;
      const scrollWidth = element.scrollWidth;
      const clientWidth = element.clientWidth;
      
      // Ensure we have enough content to scroll
      if (scrollWidth <= clientWidth) return;

      const scroll = () => {
        scrollAmount += scrollStep;
        
        // Reset to beginning when we've scrolled past half the content
        // This creates seamless infinite scrolling
        if (scrollAmount >= scrollWidth / 2) {
          scrollAmount = 0;
        }
        
        element.scrollLeft = scrollAmount;
      };

      const interval = setInterval(scroll, 16); // ~60fps for smooth animation
      return () => clearInterval(interval);
    };

    // Create infinite scroll for each section with different speeds (both desktop and mobile)
    const companiesCleanup = createInfiniteScroll(companiesScrollRef, 0.5);
    const servicesCleanup = createInfiniteScroll(servicesScrollRef, 0.8);
    const testimonialsCleanup = createInfiniteScroll(testimonialsScrollRef, 0.6);
    const mobileCompaniesCleanup = createInfiniteScroll(mobileCompaniesScrollRef, 0.5);
    const mobileServicesCleanup = createInfiniteScroll(mobileServicesScrollRef, 0.8);
    const mobileTestimonialsCleanup = createInfiniteScroll(mobileTestimonialsScrollRef, 0.6);

    return () => {
      companiesCleanup?.();
      servicesCleanup?.();
      testimonialsCleanup?.();
      mobileCompaniesCleanup?.();
      mobileServicesCleanup?.();
      mobileTestimonialsCleanup?.();
    };
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* Trusted Companies Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-lg text-gray-600 mb-2">Collaborating with</p>
            <h2 className="text-3xl font-bold text-gray-900">
              <span className="text-blue-600">50+</span> internationally renowned companies.
            </h2>
          </motion.div>

          {/* Desktop Horizontal Scroll */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="hidden md:block"
          >
            <div 
              ref={companiesScrollRef}
              className="flex space-x-4 overflow-x-hidden pb-4 scrollbar-hide"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {/* Duplicate companies for seamless infinite scroll */}
              {[...companies, ...companies].map((company, index) => (
                <motion.div
                  key={`desktop-${company.id}-${index}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: (index % companies.length) * 0.1 }}
                  viewport={{ once: true }}
                  className="flex-none w-60"
                >
                  <div className="flex items-center justify-center p-6 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200">
                    <div className="text-center">
                      <div className="w-20 h-20 bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg mx-auto mb-2 flex items-center justify-center">
                        <span className="text-lg font-bold text-gray-700">{company.name.slice(0, 2)}</span>
                      </div>
                      <p className="text-sm text-gray-600 font-medium">{company.name}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Mobile Horizontal Scroll */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="md:hidden"
          >
            <div 
              ref={mobileCompaniesScrollRef}
              className="flex space-x-4 overflow-x-hidden pb-4 scrollbar-hide"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {/* Duplicate companies for seamless infinite scroll */}
              {[...companies, ...companies].map((company, index) => (
                <motion.div
                  key={`mobile-${company.id}-${index}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: (index % companies.length) * 0.1 }}
                  viewport={{ once: true }}
                  className="flex-none w-40"
                >
                  <div className="flex items-center justify-center p-6 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg mx-auto mb-2 flex items-center justify-center">
                        <span className="text-sm font-bold text-gray-700">{company.name.slice(0, 2)}</span>
                      </div>
                      <p className="text-xs text-gray-600 font-medium">{company.name}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Explore Our Services
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                We offer recruitment solutions that encompass candidate sourcing, 
                screening, and placement, ensuring that clients have access to the 
                best-suited candidates to drive their business forward.
              </p>
              <Link
                to="/services"
                className="inline-flex items-center space-x-2 bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 group"
              >
                <span>Learn More</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </motion.div>

            {/* Right Content - Services Grid */}
            {/* Desktop Horizontal Scroll */}
            <div className="hidden sm:block">
              <div 
                ref={servicesScrollRef}
                className="flex space-x-4 overflow-x-hidden pb-4 scrollbar-hide"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {/* Duplicate services for seamless infinite scroll */}
                {[...services.slice(0, 4), ...services.slice(0, 4)].map((service, index) => (
                  <div key={`desktop-${service.id}-${index}`} className="flex-none w-80">
                    <ServiceCard service={service} index={index % 4} />
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile Horizontal Scroll */}
            <div className="sm:hidden">
              <div 
                ref={mobileServicesScrollRef}
                className="flex space-x-4 overflow-x-hidden pb-4 scrollbar-hide"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {/* Duplicate services for seamless infinite scroll */}
                {[...services.slice(0, 4), ...services.slice(0, 4)].map((service, index) => (
                  <div key={`mobile-${service.id}-${index}`} className="flex-none w-72">
                    <ServiceCard service={service} index={index % 4} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left - Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-2xl overflow-hidden relative">
                <img 
                  src="/Images/home/home2.jpeg" 
                  alt="Professional Team Working"
                  className="w-full h-full object-cover"
                />
                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                
              </div>
              {/* Floating elements */}
              <div className="absolute top-4 right-4 w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-2xl">🔍</span>
              </div>
              <div className="absolute bottom-4 left-4 w-12 h-12 bg-green-400 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-xl">💡</span>
              </div>
            </motion.div>

            {/* Right - Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="mb-4">
                <span className="text-blue-600 font-semibold">💬 Why choose Velodata?</span>
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Want to hire talent from us?
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Benefit from our AI-driven recruitment processes, leveraging our robust ATS and tapping into extensive 
                LinkedIn networks with <span className="font-semibold text-blue-600">23K+ followers</span>. With over 30 years of 
                combined expertise, our team ensures efficient conversions, ultimately delivering top-notch talent for your organization.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {whyChooseUsPoints.map((point, index) => {
                  const IconComponent = iconMap[point.icon as keyof typeof iconMap];
                  return (
                    <motion.div
                      key={point.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-start space-x-3"
                    >
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <IconComponent className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">{point.title}</h3>
                        <p className="text-sm text-gray-600">{point.description}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Talent Hiring Section */}
      <section className="py-20 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full inline-block mb-4">
                <span className="text-sm font-semibold">New</span>
              </div>
              <h2 className="text-blue-800 text-lg font-semibold mb-2">
                Dedicated Account Manager To Make It Easier To Manage Your Requirements
              </h2>
              <h3 className="text-4xl font-bold text-gray-900 mb-6">
                We Help Find The Right Candidate For You
              </h3>
              <p className="text-lg text-gray-600 mb-8">
                At Velodata, we prioritize client satisfaction and ease of management by offering a dedicated account manager 
                service. Here's how this offering benefits you:
              </p>

              <div className="space-y-6">
                {talentHiringPoints.map((point, index) => (
                  <motion.div
                    key={point.id}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start space-x-4"
                  >
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">{point.title}:</h4>
                      <p className="text-gray-600">{point.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-white rounded-2xl p-8 shadow-xl">
                <div className="aspect-[4/3] rounded-xl mb-6 overflow-hidden relative">
                  <img 
                    src="/Images/home/home3.jpeg" 
                    alt="Account Management Team"
                    className="w-full h-full object-cover"
                  />
                  {/* Image Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                  
                  {/* Overlay Content */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-black/60 backdrop-blur-sm rounded-lg p-3 text-white">
                      <div className="flex items-center space-x-2 mb-1">
                        <Target className="w-6 h-6 text-white" />
                        <p className="font-medium">Account Management</p>
                      </div>
                      <p className="text-xs text-gray-200">Dedicated support & guidance</p>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg text-center">
                    <div className="text-lg font-bold text-blue-600">24/7</div>
                    <div className="text-xs text-gray-600">Support Available</div>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg text-center">
                    <div className="text-lg font-bold text-green-600">15+</div>
                    <div className="text-xs text-gray-600">Expert Recruiters</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Question
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Get answers to some frequently asked questions about our job opportunities, 
              what services we offer and how we can benefit you
            </p>
          </motion.div>

          <div className="space-y-4">
            {faqs.slice(0, 6).map((faq, index) => (
              <Accordion key={faq.id} faq={faq} index={index} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center mt-8"
          >
            <p className="text-gray-600 mb-4">Looking For More Information? Click Here</p>
            <Link
              to="/faq"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 inline-flex items-center space-x-2"
            >
              <span>FAQ/Policies</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center bg-pink-100 text-pink-800 px-4 py-2 rounded-full mb-4">
              <span className="text-2xl mr-2">💬</span>
              <span className="font-semibold">Our Testimonials</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Best Reviews From Our Candidates
            </h2>
          </motion.div>

          {/* Desktop Horizontal Scroll */}
          <div className="hidden md:block">
            <div 
              ref={testimonialsScrollRef}
              className="flex space-x-6 overflow-x-hidden pb-4 scrollbar-hide"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {/* Duplicate testimonials for seamless infinite scroll */}
              {[...testimonials, ...testimonials].map((testimonial, index) => (
                <div key={`desktop-${testimonial.id}-${index}`} className="flex-none w-96">
                  <TestimonialCard testimonial={testimonial} index={index % testimonials.length} />
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Horizontal Scroll */}
          <div className="md:hidden">
            <div 
              ref={mobileTestimonialsScrollRef}
              className="flex space-x-6 overflow-x-hidden pb-4 scrollbar-hide"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {/* Duplicate testimonials for seamless infinite scroll */}
              {[...testimonials, ...testimonials].map((testimonial, index) => (
                <div key={`mobile-${testimonial.id}-${index}`} className="flex-none w-80">
                  <TestimonialCard testimonial={testimonial} index={index % testimonials.length} />
                </div>
              ))}
            </div>
            {/* Scroll indicator */}
            <div className="flex justify-center mt-4 space-x-2">
              {testimonials.map((_, index) => (
                <div
                  key={index}
                  className="w-2 h-2 bg-gray-300 rounded-full opacity-50"
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
