import React from 'react';
import { motion } from 'framer-motion';
import { Users, Target, TrendingUp, Award, Globe, Heart, Database, BarChart3, PieChart, Activity, Zap, Brain } from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    { icon: Users, label: 'Happy Clients', value: '50+', color: 'text-blue-600' },
    { icon: Database, label: 'Data Projects', value: '500+', color: 'text-green-600' },
    { icon: TrendingUp, label: 'Years Experience', value: '4+', color: 'text-purple-600' },
    { icon: Award, label: 'Industry Awards', value: '10+', color: 'text-orange-600' },
  ];

  const values = [
    {
      icon: Heart,
      title: 'Integrity',
      description: 'We conduct business with honesty, transparency, and ethical practices at all times.',
    },
    {
      icon: Target,
      title: 'Excellence',
      description: 'We strive for excellence in every aspect of our service delivery and client relationships.',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'We believe in the power of teamwork and building strong partnerships with our clients.',
    },
    {
      icon: Globe,
      title: 'Innovation',
      description: 'We embrace new technologies and methodologies to stay ahead in the industry.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-35 md:py-55 overflow-hidden">
        {/* Background Hero Image */}
        <div className="absolute inset-0">
          <img 
            src="/Images/about/about-hero.jpeg" 
            alt="About Velodata"
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          />
        </div>

        {/* Background Data Elements */}
        <div className="absolute inset-0 opacity-10">
          <motion.div
            animate={{ y: [-20, 20, -20], rotate: [0, 360, 0] }}
            transition={{ duration: 12, repeat: Infinity }}
            className="absolute top-20 left-20 w-16 h-16 bg-blue-200 rounded-lg flex items-center justify-center"
          >
            <Database className="w-8 h-8 text-blue-600" />
          </motion.div>
          
          <motion.div
            animate={{ y: [20, -20, 20], x: [-10, 10, -10] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute top-40 right-20 w-16 h-16 bg-green-200 rounded-lg flex items-center justify-center"
          >
            <BarChart3 className="w-8 h-8 text-green-600" />
          </motion.div>
          
          <motion.div
            animate={{ rotate: [0, -360, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 15, repeat: Infinity }}
            className="absolute bottom-20 left-40 w-16 h-16 bg-purple-200 rounded-lg flex items-center justify-center"
          >
            <PieChart className="w-8 h-8 text-purple-600" />
          </motion.div>

          <motion.div
            animate={{ y: [-15, 15, -15], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 6, repeat: Infinity }}
            className="absolute bottom-32 right-32 w-12 h-12 bg-orange-200 rounded-full flex items-center justify-center"
          >
            <Activity className="w-6 h-6 text-orange-600" />
          </motion.div>
        </div>

        {/* <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 max-w-2xl text-left"
          >
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              About <span className="text-blue-600">Velodata</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Empowering businesses through innovative recruitment solutions and advanced data analytics. 
              We are your trusted partner in building exceptional teams and driving data-driven success.
            </p>
          </motion.div>
        </div> */}
      </section>

      {/* Company Story */}
      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Founded with a vision to revolutionize the recruitment industry, Velodata has emerged as a leading 
                  consultancy firm specializing in talent acquisition and big data analytics. Our journey began with 
                  a simple yet powerful belief: that the right talent, powered by data-driven insights, can transform businesses.
                </p>
                <p>
                  Over the years, we have built a reputation for excellence, helping over 50 internationally renowned 
                  companies find the perfect candidates while providing comprehensive data solutions that drive strategic 
                  decision-making.
                </p>
                <p>
                  Our commitment to innovation, integrity, and client success has positioned us as a trusted partner 
                  in the evolving landscape of human resources and data analytics.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden aspect-square relative">
                <img 
                  src="/Images/about/about1.jpeg" 
                  alt="Building Tomorrow's Teams"
                  className="w-full h-full object-cover"
                />
                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                
                {/* Overlay Content */}
                <div className="absolute bottom-8 left-8 right-8 text-white">
                  <div className="bg-black/60 backdrop-blur-sm rounded-lg p-4">
                    <div className="flex items-center space-x-3 mb-2">
                      <Brain className="w-8 h-8 text-white" />
                      <h3 className="text-xl font-semibold">Building Tomorrow's Teams</h3>
                    </div>
                    <p className="text-sm text-gray-200">Innovative recruitment & data solutions</p>
                  </div>
                </div>
                
                {/* Floating Data Elements */}
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute top-4 right-4 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center"
                >
                  <Zap className="w-4 h-4 text-yellow-800" />
                </motion.div>
                
                <motion.div
                  animate={{ y: [-5, 5, -5] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute bottom-4 left-4 w-8 h-8 bg-green-400 rounded-full flex items-center justify-center"
                >
                  <Activity className="w-4 h-4 text-green-800" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Achievements</h2>
            <p className="text-lg text-gray-600">Numbers that speak to our commitment and success</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className={`w-16 h-16 mx-auto mb-4 bg-white rounded-full flex items-center justify-center shadow-lg ${stat.color}`}>
                  <stat.icon className="w-8 h-8" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-blue-50 rounded-2xl p-8"
            >
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To empower organizations with exceptional talent and data-driven insights that accelerate growth, 
                foster innovation, and create lasting value. We are committed to bridging the gap between 
                exceptional candidates and forward-thinking companies.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-green-50 rounded-2xl p-8"
            >
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mb-6">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be the global leader in recruitment and data consultancy, recognized for our innovation, 
                integrity, and unwavering commitment to client success. We envision a future where every 
                organization has access to the talent and insights they need to thrive.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-gradient-to-r from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do and shape our relationships with clients and candidates
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Leadership</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Meet the experienced professionals driving Velodata's vision and success
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Sarah Johnson', role: 'CEO & Founder', expertise: 'Strategic Leadership' },
              { name: 'Michael Chen', role: 'Head of Recruitment', expertise: 'Talent Acquisition' },
              { name: 'Emily Rodriguez', role: 'Data Analytics Director', expertise: 'Big Data Solutions' },
            ].map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-32 h-32 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-3xl text-white font-bold">{member.name.charAt(0)}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-blue-600 font-medium mb-2">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.expertise}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
