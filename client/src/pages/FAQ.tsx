import React from 'react';
import { motion } from 'framer-motion';
import { HelpCircle, FileText, Shield, Users } from 'lucide-react';
import Accordion from '../components/faq/Accordion';
import { faqs } from '../data';

const FAQ: React.FC = () => {
  const categories = [
    {
      id: 'services',
      title: 'Services & Solutions',
      icon: Users,
      description: 'Learn about our recruitment and data analytics services',
      faqs: faqs.filter(faq => 
        faq.question.toLowerCase().includes('service') || 
        faq.question.toLowerCase().includes('offer') ||
        faq.question.toLowerCase().includes('support')
      ),
    },
    {
      id: 'process',
      title: 'Process & Procedures',
      icon: FileText,
      description: 'Understand our recruitment and verification processes',
      faqs: faqs.filter(faq => 
        faq.question.toLowerCase().includes('background') || 
        faq.question.toLowerCase().includes('conduct') ||
        faq.question.toLowerCase().includes('manager')
      ),
    },
    {
      id: 'policies',
      title: 'Policies & Compliance',
      icon: Shield,
      description: 'Information about our policies and compliance standards',
      faqs: faqs.filter(faq => 
        faq.question.toLowerCase().includes('diversity') || 
        faq.question.toLowerCase().includes('sector') ||
        faq.question.toLowerCase().includes('additional')
      ),
    },
    {
      id: 'general',
      title: 'General Information',
      icon: HelpCircle,
      description: 'General questions about Velodata and our operations',
      faqs: faqs.filter(faq => 
        faq.question.toLowerCase().includes('reference') ||
        !faqs.filter(f => 
          f.question.toLowerCase().includes('service') || 
          f.question.toLowerCase().includes('offer') ||
          f.question.toLowerCase().includes('support') ||
          f.question.toLowerCase().includes('background') || 
          f.question.toLowerCase().includes('conduct') ||
          f.question.toLowerCase().includes('manager') ||
          f.question.toLowerCase().includes('diversity') || 
          f.question.toLowerCase().includes('sector') ||
          f.question.toLowerCase().includes('additional')
        ).includes(faq)
      ),
    },
  ];

  const policies = [
    {
      title: 'Privacy Policy',
      description: 'How we collect, use, and protect your personal information',
      lastUpdated: 'Last updated: September 2024',
    },
    {
      title: 'Terms & Conditions',
      description: 'Terms of service for using our platform and services',
      lastUpdated: 'Last updated: September 2024',
    },
    {
      title: 'Data Protection Policy',
      description: 'Our commitment to protecting your data and privacy rights',
      lastUpdated: 'Last updated: August 2024',
    },
    {
      title: 'Equal Opportunity Policy',
      description: 'Our commitment to diversity, equity, and inclusion',
      lastUpdated: 'Last updated: July 2024',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-35 md:py-55 overflow-hidden">
        {/* Hero Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/Images/faq/faq-hero.jpeg')"
          }}
        >
        </div>
        
        {/* <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 max-w-2xl text-left"
          >
            <h1 className="text-5xl font-bold text-white mb-6">
              FAQ & <span className="text-blue-400">Policies</span>
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
              Find answers to frequently asked questions and learn about our policies 
              that govern our services and operations.
            </p>
          </motion.div>
        </div> */}
      </section>

      {/* FAQ Categories */}
      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Browse through our comprehensive FAQ collection organized by categories
            </p>
          </motion.div>

          {categories.map((category, categoryIndex) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <div className="flex items-center mb-8">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                  <category.icon className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{category.title}</h3>
                  <p className="text-gray-600">{category.description}</p>
                </div>
              </div>

              <div className="space-y-4">
                {category.faqs.map((faq, index) => (
                  <Accordion key={faq.id} faq={faq} index={index} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* All FAQs Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">All Questions & Answers</h2>
            <p className="text-lg text-gray-600">
              Complete list of frequently asked questions about our services
            </p>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <Accordion key={faq.id} faq={faq} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Policies Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Policies</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Review our policies that outline how we operate and protect your interests
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {policies.map((policy, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5 text-blue-600" />
                  </div>
                  <span className="text-xs text-gray-500 bg-white px-2 py-1 rounded">
                    {policy.lastUpdated}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{policy.title}</h3>
                <p className="text-gray-600 mb-4">{policy.description}</p>
                <button className="text-blue-600 font-medium hover:text-blue-700 transition-colors">
                  Read Full Policy →
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Support */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4">Still Have Questions?</h2>
            <p className="text-xl text-blue-100 mb-8">
              Can't find the answer you're looking for? Our support team is here to help.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center">
              <a
                href="mailto:info@velodata.in"
                className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
              >
                Email Support
              </a>
              <a
                href="/contact"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors duration-200"
              >
                Contact Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
