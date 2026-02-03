import React from 'react';
import { motion } from 'framer-motion';
import { Search, Users, Megaphone, BarChart3, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services: React.FC = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const services = [
    {
      icon: <Search size={48} />,
      title: 'Strategy & Planning',
      description: 'Comprehensive campaign strategy development tailored to your brand objectives and target audience.',
      features: [
        'Audience research and segmentation',
        'Platform-specific strategy development',
        'Campaign timeline and milestone planning',
        'KPI definition and goal setting'
      ],
      
    },
    {
      icon: <Users size={48} />,
      title: 'Influencer Outreach',
      description: 'Access to our curated network of premium creators across Instagram, YouTube, and TikTok.',
      features: [
        'Creator vetting and selection',
        'Contract negotiation and management',
        'Relationship building and maintenance',
        'Performance-based matching algorithms'
      ],
      
    },
    {
      icon: <Megaphone size={48} />,
      title: 'Paid Amplification',
      description: 'Maximize campaign reach through strategic paid promotion and cross-platform distribution.',
      features: [
        'Sponsored content optimization',
        'Cross-platform campaign coordination',
        'Budget allocation and optimization',
        'Real-time campaign adjustments'
      ],
     
    },
    {
      icon: <BarChart3 size={48} />,
      title: 'Reporting & Analytics',
      description: 'Comprehensive performance tracking with actionable insights and ROI measurement.',
      features: [
        'Real-time performance dashboards',
        'Detailed engagement analytics',
        'ROI and conversion tracking',
        'Strategic recommendations for optimization'
      ],
      
    }
  ];

  const process = [
    {
      step: '01',
      title: 'Discovery & Strategy',
      description: 'We start by understanding your brand, objectives, and target audience to develop a customized campaign strategy.'
    },
    {
      step: '02',
      title: 'Creator Selection',
      description: 'Our team identifies and vets the perfect creators from our network who align with your brand values and audience.'
    },
    {
      step: '03',
      title: 'Campaign Execution',
      description: 'We manage all aspects of campaign execution, from content creation to publishing and optimization.'
    },
    {
      step: '04',
      title: 'Performance Analysis',
      description: 'Detailed reporting and analysis provide insights on performance and recommendations for future campaigns.'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-20"
    >
      {/* Hero Section */}
      <section className="py-32 bg-gradient-to-br from-black via-red-900 to-black text-red-500 relative">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="max-w-6xl mx-auto px-6 text-center relative z-10 pt-20">
          <motion.h1 {...fadeInUp} className="text-6xl font-bold mb-8">
            SERVICES
          </motion.h1>
          <motion.p 
            {...fadeInUp}
            transition={{ delay: 0.2 }}
            className="text-2xl text-red-300 leading-relaxed font-semibold"
          >
            <span className="text-red-500">Elite solutions</span> designed to maximize your brand's 
            reach, engagement, and <span className="text-red-400">explosive ROI</span> across all platforms.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-32 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              {...fadeInUp}
              transition={{ delay: index * 0.1 }}
              className={`grid lg:grid-cols-2 gap-20 items-center mb-32 ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}
            >
              <div className={`${index % 2 === 1 ? 'lg:col-start-2' : ''} relative overflow-hidden`}>
                <div 
                  className="absolute -inset-4 bg-gradient-to-r from-red-500/20 to-red-600/20 rounded-3xl transform -rotate-1"
                  style={{ 
                    clipPath: index % 2 === 0 ? 'polygon(0% 0%, 100% 0%, 85% 100%, 0% 100%)' : 'polygon(15% 0%, 100% 0%, 100% 100%, 0% 100%)'
                  }}
                ></div>
                <div className="bg-red-500 p-12 rounded-3xl relative z-10 hover:bg-red-400 transition-all duration-500 transform hover:rotate-1">
                <div className="mb-8">
                  <div className="bg-black w-20 h-20 rounded-full flex items-center justify-center text-red-500 mb-8 hover:scale-110 transition-transform">
                    {service.icon}
                  </div>
                </div>
                <h2 className="text-5xl font-bold mb-8 text-black">{service.title}</h2>
                <p className="text-xl text-black mb-10 leading-relaxed font-semibold">
                  {service.description}
                </p>
                <ul className="space-y-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start group">
                      <ArrowRight size={24} className="text-black mt-1 mr-4 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
                      <span className="text-black font-medium text-lg">{feature}</span>
                    </li>
                  ))}
                </ul>
                </div>
              </div>
              <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                <div 
                  className="relative overflow-hidden group"
                  style={{ 
                    clipPath: index % 2 === 0 ? 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)' : 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)'
                  }}
                >
                  <img 
                    src={service.image}
                    alt={service.title}
                    className="w-full h-96 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-red-900/50 to-transparent"></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="py-32 bg-gradient-to-r from-red-500 to-red-600 text-black">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-7xl font-bold mb-8">OUR PROCESS</h2>
            <p className="text-2xl font-bold max-w-3xl mx-auto">
              A proven methodology that ensures every campaign delivers exceptional results 
              and measurable business impact.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <motion.div
                key={step.step}
                {...fadeInUp}
                transition={{ delay: index * 0.1 }}
                className="text-center bg-black/20 backdrop-blur-sm p-10 rounded-3xl hover:bg-black/30 transition-all transform hover:scale-105"
              >
                <div className="text-8xl font-bold mb-8">
                  <span className="text-black/50">{step.step}</span>
                </div>
                <h3 className="text-2xl font-bold mb-6">{step.title}</h3>
                <p className="font-semibold leading-relaxed text-lg">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-gradient-to-b from-black to-red-900">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.div {...fadeInUp}>
            <h2 className="text-7xl font-bold mb-8 text-red-500">READY TO DOMINATE?</h2>
            <p className="text-2xl text-red-300 mb-12 leading-relaxed font-semibold">
              Let's discuss how our services can help you achieve your influencer marketing goals 
              and drive <span className="text-red-500">explosive business results</span>.
            </p>
            <Link 
              to="/contact"
              className="bg-red-500 text-black px-16 py-8 rounded-full text-2xl font-black hover:bg-red-400 hover:shadow-2xl hover:shadow-red-500/50 transition-all duration-300 inline-flex items-center group animate-pulse-glow"
            >
              START NOW
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Services;