import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, DollarSign, Users, Star, ArrowRight, Database, BarChart3, Network, Brain, Cpu, Activity } from 'lucide-react';
import TestimonialCard from '../components/testimonial/TestimonialCard';
import { testimonials } from '../data';

const Careers: React.FC = () => {
  const jobOpenings = [
    {
      id: 1,
      title: 'Senior Recruitment Consultant',
      department: 'Talent Acquisition',
      location: 'Bangalore, India',
      type: 'Full-time',
      experience: '3-5 years',
      salary: '₹8-12 LPA',
      description: 'Lead recruitment efforts for premium clients and mentor junior consultants.',
      requirements: ['Bachelor\'s degree', 'Recruitment experience', 'Strong communication skills'],
    },
    {
      id: 2,
      title: 'Data Analytics Specialist',
      department: 'Data Science',
      location: 'Bangalore, India',
      type: 'Full-time',
      experience: '2-4 years',
      salary: '₹10-15 LPA',
      description: 'Analyze recruitment data and provide insights to improve hiring processes.',
      requirements: ['Data Science background', 'Python/R expertise', 'Statistical analysis'],
    },
    {
      id: 3,
      title: 'Business Development Executive',
      department: 'Sales',
      location: 'Remote',
      type: 'Full-time',
      experience: '1-3 years',
      salary: '₹6-10 LPA',
      description: 'Identify and develop new business opportunities with potential clients.',
      requirements: ['Sales experience', 'Client relationship management', 'Target-driven approach'],
    },
    {
      id: 4,
      title: 'HR Operations Coordinator',
      department: 'Human Resources',
      location: 'Bangalore, India',
      type: 'Full-time',
      experience: '1-2 years',
      salary: '₹4-6 LPA',
      description: 'Support HR operations and assist with employee onboarding processes.',
      requirements: ['HR certification', 'Administrative skills', 'Team collaboration'],
    },
  ];

  const benefits = [
    {
      icon: <DollarSign className="w-8 h-8 text-green-600" />,
      title: 'Competitive Salary',
      description: 'Market-competitive compensation with performance bonuses',
    },
    {
      icon: <Activity className="w-8 h-8 text-red-600" />,
      title: 'Health Benefits',
      description: 'Comprehensive health insurance for you and your family',
    },
    {
      icon: <Brain className="w-8 h-8 text-purple-600" />,
      title: 'Learning & Development',
      description: 'Continuous learning opportunities and skill development programs',
    },
    {
      icon: <Network className="w-8 h-8 text-blue-600" />,
      title: 'Work-Life Balance',
      description: 'Flexible working hours and generous vacation policy',
    },
    {
      icon: <BarChart3 className="w-8 h-8 text-orange-600" />,
      title: 'Career Growth',
      description: 'Clear career progression paths and mentorship programs',
    },
    {
      icon: <Users className="w-8 h-8 text-cyan-600" />,
      title: 'Team Events',
      description: 'Regular team building activities and celebration events',
    },
  ];

  const whyJoinUs = [
    'Work with 50+ international companies',
    'Be part of a dynamic and growing team',
    'Access to cutting-edge recruitment technologies',
    'Mentorship from industry experts',
    'Opportunity to shape the future of recruitment',
    'Collaborative and inclusive work environment',
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-35 md:py-55 overflow-hidden">
        {/* Hero Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/Images/career/career-hero.jpeg')"
          }}
        >
        </div>
        
        {/* Background Data Elements */}
        <div className="absolute inset-0 opacity-10">
          <motion.div
            animate={{ y: [-15, 15, -15], rotate: [0, 270, 360] }}
            transition={{ duration: 18, repeat: Infinity }}
            className="absolute top-20 left-16 w-18 h-18 bg-blue-200 rounded-xl flex items-center justify-center"
          >
            <Database className="w-9 h-9 text-blue-600" />
          </motion.div>
          
          <motion.div
            animate={{ x: [-12, 12, -12], y: [8, -8, 8] }}
            transition={{ duration: 14, repeat: Infinity }}
            className="absolute top-36 right-20 w-16 h-16 bg-green-200 rounded-lg flex items-center justify-center"
          >
            <BarChart3 className="w-8 h-8 text-green-600" />
          </motion.div>
          
          <motion.div
            animate={{ rotate: [0, 360], scale: [0.9, 1.3, 0.9] }}
            transition={{ duration: 20, repeat: Infinity }}
            className="absolute bottom-28 left-24 w-20 h-20 bg-purple-200 rounded-xl flex items-center justify-center"
          >
            <Network className="w-10 h-10 text-purple-600" />
          </motion.div>

          <motion.div
            animate={{ y: [-8, 8, -8], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 12, repeat: Infinity }}
            className="absolute bottom-44 right-16 w-14 h-14 bg-orange-200 rounded-full flex items-center justify-center"
          >
            <Brain className="w-7 h-7 text-orange-600" />
          </motion.div>

          <motion.div
            animate={{ rotate: [0, -180, -360], scale: [1, 1.4, 1] }}
            transition={{ duration: 16, repeat: Infinity }}
            className="absolute top-52 left-1/2 w-12 h-12 bg-yellow-200 rounded-lg flex items-center justify-center"
          >
            <Cpu className="w-6 h-6 text-yellow-600" />
          </motion.div>

          <motion.div
            animate={{ y: [12, -12, 12], x: [4, -4, 4] }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute bottom-20 left-1/3 w-16 h-16 bg-cyan-200 rounded-xl flex items-center justify-center"
          >
            <Activity className="w-8 h-8 text-cyan-600" />
          </motion.div>

          {/* Connecting Network Lines */}
          <svg className="absolute inset-0 w-full h-full opacity-15">
            <motion.path
              d="M100,150 Q300,100 500,200 T900,180"
              stroke="url(#careerGradient1)"
              strokeWidth="3"
              fill="none"
              strokeDasharray="8,4"
              animate={{ strokeDashoffset: [0, -12] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            <motion.path
              d="M150,300 Q400,250 650,320 T1000,300"
              stroke="url(#careerGradient2)"
              strokeWidth="2"
              fill="none"
              strokeDasharray="6,6"
              animate={{ strokeDashoffset: [0, -12] }}
              transition={{ duration: 5, repeat: Infinity }}
            />
            <defs>
              <linearGradient id="careerGradient1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="50%" stopColor="#10B981" />
                <stop offset="100%" stopColor="#8B5CF6" />
              </linearGradient>
              <linearGradient id="careerGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#F59E0B" />
                <stop offset="50%" stopColor="#EF4444" />
                <stop offset="100%" stopColor="#06B6D4" />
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
            <h1 className="text-5xl font-bold text-white mb-6">
              Join Our <span className="text-blue-400">Team</span>
            </h1>
            <p className="text-xl text-gray-200 max-w-xl leading-relaxed mb-8">
              Build your career with a leading recruitment and data consultancy firm. 
              Help shape the future of talent acquisition while growing professionally.
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 justify-start">
              <a
                href="#openings"
                className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center space-x-2"
              >
                <Briefcase className="w-5 h-5" />
                <span>View Open Positions</span>
              </a>
              <a
                href="#culture"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-colors duration-200"
              >
                Learn About Our Culture
              </a>
            </div>
          </motion.div>
        </div> */}
      </section>

      {/* Why Join Us */}
      <section id="culture" className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Why Join Velodata?</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                At Velodata, we believe our people are our greatest asset. We're committed to creating 
                an environment where talented individuals can thrive, grow, and make a meaningful impact.
              </p>

              <div className="space-y-4">
                {whyJoinUs.map((reason, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-3"
                  >
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-700">{reason}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div 
                className="bg-cover bg-center bg-no-repeat rounded-2xl aspect-square flex items-center justify-center relative overflow-hidden"
                style={{
                  backgroundImage: "url('/Images/career/career1.jpeg')"
                }}
              >
                {/* Dark overlay for better text readability */}
                <div className="absolute inset-0 bg-black/40 rounded-2xl"></div>
                
                {/* Background Grid Pattern */}
                <div className="absolute inset-0 opacity-20">
                  <div className="grid grid-cols-6 grid-rows-6 h-full w-full">
                    {Array.from({ length: 36 }).map((_, i) => (
                      <div key={i} className="border border-white/30"></div>
                    ))}
                  </div>
                </div>
                
                {/* Central Team Icon */}
                <div className="relative z-10 text-center">
                  <motion.div 
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 5, repeat: Infinity }}
                    className="w-32 h-32 bg-blue-600/80 backdrop-blur-sm rounded-full mx-auto mb-6 flex items-center justify-center border-4 border-white/20"
                  >
                    <Users className="w-16 h-16 text-white" />
                  </motion.div>
                  <h3 className="text-xl font-semibold text-white drop-shadow-lg">Join Our Team</h3>
                </div>
                
                {/* Floating Data Elements */}
                <motion.div
                  animate={{ y: [-8, 8, -8], rotate: [0, 360] }}
                  transition={{ duration: 12, repeat: Infinity }}
                  className="absolute top-4 right-4 w-12 h-12 bg-yellow-400/80 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/20"
                >
                  <Database className="w-6 h-6 text-yellow-800" />
                </motion.div>
                
                <motion.div
                  animate={{ x: [-4, 4, -4], y: [3, -3, 3] }}
                  transition={{ duration: 8, repeat: Infinity }}
                  className="absolute bottom-4 left-4 w-10 h-10 bg-green-400/80 backdrop-blur-sm rounded-lg flex items-center justify-center border-2 border-white/20"
                >
                  <BarChart3 className="w-5 h-5 text-green-800" />
                </motion.div>
                
                <motion.div
                  animate={{ scale: [0.8, 1.2, 0.8], rotate: [0, 180] }}
                  transition={{ duration: 10, repeat: Infinity }}
                  className="absolute top-1/2 right-2 w-8 h-8 bg-purple-400/80 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/20"
                >
                  <Cpu className="w-4 h-4 text-purple-800" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Employee Benefits</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We offer comprehensive benefits designed to support your well-being and career growth
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <motion.div 
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 4, repeat: Infinity, delay: index * 0.5 }}
                  className="mb-4"
                >
                  {benefit.icon}
                </motion.div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Openings */}
      <section id="openings" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Current Openings</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore exciting career opportunities and find your perfect role at Velodata
            </p>
          </motion.div>

          {/* Desktop Grid */}
          <div className="hidden lg:grid grid-cols-1 lg:grid-cols-2 gap-8">
            {jobOpenings.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{job.title}</h3>
                    <span className="text-blue-600 font-medium">{job.department}</span>
                  </div>
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                    {job.type}
                  </span>
                </div>

                <p className="text-gray-600 mb-4">{job.description}</p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span>{job.location}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>{job.experience} experience</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <DollarSign className="w-4 h-4" />
                    <span>{job.salary}</span>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-medium text-gray-900 mb-2">Requirements:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {job.requirements.map((req, reqIndex) => (
                      <li key={reqIndex} className="flex items-center space-x-2">
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center space-x-2 group">
                  <span>Apply Now</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </button>
              </motion.div>
            ))}
          </div>

          {/* Mobile Horizontal Scroll */}
          <div className="lg:hidden">
            <div className="flex space-x-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
              {jobOpenings.map((job, index) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex-none w-80 snap-center bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{job.title}</h3>
                      <span className="text-blue-600 font-medium text-sm">{job.department}</span>
                    </div>
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
                      {job.type}
                    </span>
                  </div>

                  <p className="text-gray-600 mb-4 text-sm">{job.description}</p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <MapPin className="w-3 h-3" />
                      <span className="text-xs">{job.location}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Clock className="w-3 h-3" />
                      <span className="text-xs">{job.experience} experience</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <DollarSign className="w-3 h-3" />
                      <span className="text-xs">{job.salary}</span>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-medium text-gray-900 mb-2 text-sm">Requirements:</h4>
                    <ul className="text-xs text-gray-600 space-y-1">
                      {job.requirements.slice(0, 3).map((req, reqIndex) => (
                        <li key={reqIndex} className="flex items-center space-x-2">
                          <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center space-x-2 group text-sm">
                    <span>Apply Now</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-200" />
                  </button>
                </motion.div>
              ))}
            </div>
            {/* Scroll indicator */}
            <div className="flex justify-center mt-4 space-x-2">
              {jobOpenings.map((_, index) => (
                <div
                  key={index}
                  className="w-2 h-2 bg-gray-300 rounded-full opacity-50"
                />
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <p className="text-gray-600 mb-4">Don't see a role that fits? We're always looking for talented individuals.</p>
            <a
              href="mailto:careers@velodata.in"
              className="inline-flex items-center space-x-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors"
            >
              <span>Send us your resume</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Employee Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full mb-4">
              <Star className="w-5 h-5 mr-2" />
              <span className="font-semibold">Employee Stories</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              What Our Team Says
            </h2>
            <p className="text-lg text-gray-600">
              Hear from our employees about their experience working at Velodata
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Application Process</h2>
            <p className="text-lg text-gray-600">
              Our streamlined hiring process ensures a smooth experience for all candidates
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Apply Online', description: 'Submit your application through our portal' },
              { step: '02', title: 'Initial Screening', description: 'HR team reviews your application' },
              { step: '03', title: 'Interview Process', description: 'Technical and cultural fit interviews' },
              { step: '04', title: 'Offer & Onboarding', description: 'Job offer and welcome to the team' },
            ].map((process, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full mx-auto mb-4 flex items-center justify-center text-xl font-bold">
                  {process.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{process.title}</h3>
                <p className="text-gray-600 text-sm">{process.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Careers;
