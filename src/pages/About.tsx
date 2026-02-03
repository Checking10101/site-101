import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Globe, Target } from 'lucide-react';

const About: React.FC = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const values = [
    {
      icon: <Award size={32} />,
      title: 'Excellence',
      description: 'We deliver premium results through meticulous attention to detail and strategic thinking.'
    },
    {
      icon: <Users size={32} />,
      title: 'Authenticity',
      description: 'We believe in genuine partnerships that create meaningful connections between brands and audiences.'
    },
    {
      icon: <Globe size={32} />,
      title: 'Innovation',
      description: 'We stay ahead of trends and continuously evolve our strategies to maximize impact.'
    },
    {
      icon: <Target size={32} />,
      title: 'Results',
      description: 'Every campaign is designed with clear objectives and measurable outcomes in mind.'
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
          <motion.h1 {...fadeInUp} className="text-6xl font-bold mb-8 font-display">
            ABOUT US
          </motion.h1>
          <motion.p 
            {...fadeInUp}
            transition={{ delay: 0.2 }}
            className="text-2xl text-red-300 leading-relaxed font-semibold font-body"
          >
            Founded in 2020, we've built the <span className="text-red-500 font-display">premier agency</span> by focusing on 
            authentic partnerships, data-driven strategies, and <span className="text-red-400 font-display">exceptional execution</span>. 
            Our mission: turn influence into <span className="text-red-500 font-bold font-display">explosive business impact</span>.
          </motion.p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-32 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <motion.div {...fadeInUp} className="relative overflow-hidden">
              <div 
                className="absolute -inset-4 bg-gradient-to-r from-red-500/20 to-red-600/20 rounded-3xl transform rotate-1"
                style={{ clipPath: 'polygon(0% 0%, 100% 0%, 85% 100%, 0% 100%)' }}
              ></div>
              <div className="bg-red-500 p-12 rounded-3xl relative z-10 hover:bg-red-400 transition-all duration-500">
              <h2 className="text-5xl font-bold mb-8 text-black font-display">OUR VISION</h2>
              <p className="text-xl text-black leading-relaxed mb-10 font-semibold font-body">
                To <span className="font-bold font-display">revolutionize</span> how brands connect with audiences through authentic influencer 
                partnerships that drive genuine engagement and <span className="font-bold font-display">explosive business growth</span>.
              </p>
              <h2 className="text-5xl font-bold mb-8 text-black font-display">OUR MISSION</h2>
              <p className="text-xl text-black leading-relaxed font-semibold font-body">
                We bridge the gap between <span className="font-bold font-display">elite brands</span> and creators, crafting strategic campaigns that 
                resonate with audiences and deliver <span className="font-bold font-display">measurable results</span> across all platforms.
              </p>
              </div>
            </motion.div>
            <motion.div 
              {...fadeInUp}
              transition={{ delay: 0.2 }}
              className="relative overflow-hidden"
              style={{ clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)' }}
            >
              
              <div className="absolute inset-0 bg-gradient-to-t from-red-900/50 to-transparent"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-32 bg-gradient-to-r from-red-500 to-red-600 text-black">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-7xl font-bold mb-8 font-display">OUR VALUES</h2>
            <p className="text-2xl font-bold max-w-3xl mx-auto font-body">
              The principles that guide everything we do and every partnership we build.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                {...fadeInUp}
                transition={{ delay: index * 0.1 }}
                className="bg-black/20 backdrop-blur-sm p-10 text-center rounded-3xl hover:shadow-2xl hover:bg-black/30 transition-all duration-500 hover:-translate-y-4 transform hover:scale-105"
              >
                <div className="bg-black w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8 text-red-500 hover:scale-110 transition-transform">
                  {value.icon}
                </div>
                <h3 className="text-2xl font-bold mb-6 font-display">{value.title}</h3>
                <p className="font-semibold leading-relaxed text-lg font-body">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-gradient-to-b from-black to-red-900">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.div {...fadeInUp}>
            <h2 className="text-7xl font-bold mb-8 text-red-500">JOIN THE ELITE</h2>
            <p className="text-2xl text-red-300 mb-12 leading-relaxed font-semibold">
              Whether you're a brand looking to <span className="text-red-500">dominate</span> or a creator ready to partner with 
              <span className="text-red-400"> premium companies</span>, we'd love to work with you.
            </p>
            <div className="flex flex-col sm:flex-row gap-8 justify-center">
              <a 
                href="/contact"
                className="bg-red-500 text-black px-12 py-6 rounded-full text-xl font-black hover:bg-red-400 hover:shadow-2xl hover:shadow-red-500/50 transition-all duration-300 animate-pulse-glow"
              >
                PARTNER WITH US
              </a>
              <a 
                href="/contact"
                className="border-3 border-red-500 text-red-500 px-12 py-6 rounded-full text-xl font-black hover:bg-red-500 hover:text-black transition-all duration-300"
              >
                JOIN NETWORK
              </a>
            </div>
          </motion.div>
        </div>
      </section>
     </motion.div>
  );
};

export default About;