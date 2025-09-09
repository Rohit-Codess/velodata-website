import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Users, Database, TrendingUp, PieChart, Activity, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 overflow-hidden">
      {/* Mobile Background Image */}
      {/* <div className="absolute inset-0 md:hidden">
        <img 
          src="https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
          alt="Professional team working"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      </div> */}

      {/* Desktop Background Pattern with Data Elements */}
      <div className="absolute inset-0 opacity-10 hidden md:block">
        <div className="absolute top-20 right-20 w-72 h-72 bg-blue-200 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-cyan-200 rounded-full blur-3xl"></div>
        
        {/* Floating Data Icons */}
        <motion.div
          animate={{ y: [-20, 20, -20], rotate: [0, 360, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-40 left-40 w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center"
        >
          <Database className="w-8 h-8 text-blue-600" />
        </motion.div>
        
        <motion.div
          animate={{ y: [20, -20, 20], x: [-10, 10, -10] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-60 right-40 w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center"
        >
          <TrendingUp className="w-8 h-8 text-green-600" />
        </motion.div>
        
        <motion.div
          animate={{ rotate: [0, -360, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-40 right-60 w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center"
        >
          <PieChart className="w-8 h-8 text-purple-600" />
        </motion.div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6"
            >
              Empowering Your Success:
              <span className="block text-blue-600 ">Trusted Partner</span>
              <span className="block">in Recruitment</span>
              <span className="block">and Big Data Consultancy</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg text-gray-600 mb-8 max-w-xl"
            >
              With over two decades of expertise under our belt, we excel in delivering exceptional results.
              We combine expertise in big data analytics with specialized recruitment services to help
              businesses unlock their full potential in today's data-driven world.
            </motion.p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex items-center space-x-6 mb-8"
            >
              <div className="flex items-center space-x-2">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 bg-blue-500 rounded-full border-2 border-white"></div>
                  <div className="w-8 h-8 bg-green-500 rounded-full border-2 border-white"></div>
                  <div className="w-8 h-8 bg-orange-500 rounded-full border-2 border-white"></div>
                  <div className="w-8 h-8 bg-purple-500 rounded-full border-2 border-white"></div>
                </div>
                <span className="text-slate-700 font-semibold">29K+ Active Candidates</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4"
            >
              <Link
                to="/contact"
                className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center space-x-2 group"
              >
                <span>Book Now</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
              <Link
                to="/about"
                className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition-colors duration-200 flex items-center justify-center space-x-2"
              >
                <Users className="w-5 h-5" />
                <span>Learn More</span>
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Content - Image/Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="relative bg-white bg-opacity-95 md:bg-white rounded-2xl shadow-2xl p-8">
              {/* Hero Main Image */}
              <div className="aspect-square rounded-xl mb-6 relative overflow-hidden">
                <img 
                  src="/Images/home/home1.jpeg" 
                  alt="Professional Data Analytics Team"
                  className="w-full h-full object-cover rounded-xl"
                />
                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent rounded-xl"></div>
                
                {/* Overlay Content */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-sm font-medium bg-black/50 backdrop-blur-sm px-3 py-2 rounded-lg">
                    Professional Data Analytics
                  </p>
                </div>
                
                {/* Floating Data Points */}
                <motion.div
                  animate={{ y: [-5, 5, -5], x: [-2, 2, -2] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute top-4 right-4 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center shadow-lg"
                >
                  <Activity className="w-4 h-4 text-white" />
                </motion.div>
                
                <motion.div
                  animate={{ y: [5, -5, 5], x: [2, -2, 2] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute top-4 left-4 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center shadow-lg"
                >
                  <Zap className="w-4 h-4 text-white" />
                </motion.div>
              </div>
              
              {/* Stats Cards without Images */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-600 rounded-lg p-4 text-white text-center h-24 flex flex-col items-center justify-center">
                  <div className="text-2xl font-bold">50+</div>
                  <div className="text-xs">International Companies</div>
                </div>
                <div className="bg-green-600 rounded-lg p-4 text-white text-center h-24 flex flex-col items-center justify-center">
                  <div className="text-2xl font-bold">4+</div>
                  <div className="text-xs">Years Experience</div>
                </div>
              </div>
            </div>

            {/* Floating elements with Data Theme */}
            <motion.div
              animate={{ y: [-10, 10, -10], rotate: [0, 10, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-4 -right-4 w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg"
            >
              <Database className="w-8 h-8 text-yellow-800" />
            </motion.div>
            
            <motion.div
              animate={{ y: [10, -10, 10], x: [-5, 5, -5] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -bottom-4 -left-4 w-16 h-16 bg-green-400 rounded-full flex items-center justify-center shadow-lg"
            >
              <TrendingUp className="w-8 h-8 text-green-800" />
            </motion.div>
            
            <motion.div
              animate={{ scale: [1, 1.1, 1], rotate: [0, 180, 360] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute top-1/2 -right-8 w-12 h-12 bg-purple-400 rounded-full flex items-center justify-center shadow-lg"
            >
              <PieChart className="w-6 h-6 text-purple-800" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-16 fill-white">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
