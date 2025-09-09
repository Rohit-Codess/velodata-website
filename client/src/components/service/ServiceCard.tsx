import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BarChart3, Users, UserCheck, Shield, Search, Building2 } from 'lucide-react';
import type { Service } from '../../types';

interface ServiceCardProps {
  service: Service;
  index: number;
}

const iconMap = {
  BarChart3,
  Users,
  UserCheck,
  Shield,
  Search,
  Building2,
};

const ServiceCard: React.FC<ServiceCardProps> = ({ service, index }) => {
  const IconComponent = iconMap[service.icon as keyof typeof iconMap];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-gray-100 hover:border-blue-200"
    >
      <div className="flex flex-col h-full">
        {/* Icon */}
        <div className={`w-16 h-16 rounded-xl ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
          <IconComponent className="w-8 h-8" />
        </div>

        {/* Content */}
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
            {service.title}
          </h3>
          <p className="text-gray-600 leading-relaxed mb-6">
            {service.description}
          </p>
        </div>

        {/* Read More Link */}
        <div className="flex items-center text-blue-600 font-medium group-hover:text-blue-700 transition-colors duration-300">
          <span className="mr-2">Read More</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
        </div>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
