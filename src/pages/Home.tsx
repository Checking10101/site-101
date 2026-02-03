import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, TrendingUp, Users, Target } from "lucide-react";
import { motion } from "framer-motion";
import BrandCarousel from "../components/BrandCarousel";

const Home: React.FC = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  const caseStudies = [];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-20"
    >
      {/* Background Logo */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `url('/transparent logos white/logo.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: 0.08
        }}
      ></div>
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-red-900 to-black text-red-500 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10 pt-20">
          {/* Logo */}
          <motion.div
            {...fadeInUp}
            className="mb-12"
          >
            <img
              src="/transparent logos white/logo.png"
              alt="Astruxe Logo"
              className="w-48 md:w-64 lg:w-80 mx-auto drop-shadow-2xl hover:scale-105 transition-transform duration-300"
            />
          </motion.div>

          <motion.h1
            {...fadeInUp}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold mb-8 leading-tight font-display"
          >
            <span className="text-black bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
              for ENGAGEMENT & activation
            </span>
          </motion.h1>

          <motion.p
            {...fadeInUp}
            transition={{ delay: 0.3 }}
            className="text-xl md:text-2xl text-red-300 mb-12 max-w-3xl mx-auto leading-relaxed font-body"
          >
            <span className="text-red-500 font-semibold">
              Trusted by Revolut, Ubisoft, Shure and 100+
            </span>{" "}
            <span className="text-red-500 font-semibold">
              other brands to connect them with world-class CREATORS
            </span>
            <span className="text-red-400 font-bold"></span>
          </motion.p>

          <motion.div
            {...fadeInUp}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <Link
              to="/creator"
              className="bg-red-500 text-black px-12 py-6 rounded-full text-xl font-bold hover:bg-red-400 hover:shadow-2xl hover:shadow-red-500/50 transition font-display"
            >
              I'm a Creator
              <ArrowRight
                className="ml-2 group-hover:translate-x-1 transition-transform"
                size={20}
              />
            </Link>
             <Link
              to="/brand"
              className="bg-red-500 text-black px-12 py-6 rounded-full text-xl font-bold hover:bg-red-400 hover:shadow-2xl hover:shadow-red-500/50 transition font-display"
            >
              I'm a Brand
              <ArrowRight
                className="ml-2 group-hover:translate-x-1 transition-transform"
                size={20}
              />
            </Link>
            
            
          </motion.div>
        </div>
      </section>

      {/* Brand Carousel */}
      <BrandCarousel />

      {/* Stats Section */}
      <section className="py-32 bg-black relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-red-900/20 to-black"></div>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-16 relative z-10">
            <motion.div
              {...fadeInUp}
              className="relative overflow-hidden text-center group"
              style={{
                clipPath:
                  "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
              }}
            >
              <div className="bg-red-500 p-12 h-80 flex flex-col items-center justify-center group-hover:bg-red-400 transition-all duration-500 animate-float">
                <div className="bg-black w-20 h-20 rounded-full flex items-center justify-center mb-6 group-hover:scale-125 transition-transform">
                  <TrendingUp size={40} className="text-red-500" />
                </div>
                <h3 className="text-6xl font-bold mb-4 text-black font-display">1.1B+</h3>
                <p className="text-black text-xl font-semibold font-body">TOTAL REACH</p>
              </div>
            </motion.div>

            <motion.div
              {...fadeInUp}
              transition={{ delay: 0.1 }}
              className="relative overflow-hidden text-center group"
              style={{
                clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
              }}
            >
              <div
                className="bg-red-600 p-12 h-80 flex flex-col items-center justify-center group-hover:bg-red-500 transition-all duration-500 animate-float"
                style={{ animationDelay: "2s" }}
              >
                <div className="bg-black w-20 h-20 rounded-full flex items-center justify-center mb-6 group-hover:scale-125 transition-transform">
                  <Users size={40} className="text-red-500" />
                </div>
                <h3 className="text-6xl font-bold mb-4 text-black font-display">500+</h3>
                <p className="text-black text-xl font-semibold font-body">CREATORS</p>
              </div>
            </motion.div>

            <motion.div
              {...fadeInUp}
              transition={{ delay: 0.2 }}
              className="relative overflow-hidden text-center group"
              style={{ clipPath: "polygon(0% 0%, 100% 0%, 85% 100%, 0% 100%)" }}
            >
              <div
                className="bg-red-700 p-12 h-80 flex flex-col items-center justify-center group-hover:bg-red-600 transition-all duration-500 animate-float"
                style={{ animationDelay: "4s" }}
              >
                <div className="bg-black w-20 h-20 rounded-full flex items-center justify-center mb-6 group-hover:scale-125 transition-transform">
                  <Target size={40} className="text-red-500" />
                </div>
                <h3 className="text-6xl font-bold mb-4 text-black font-display">31%</h3>
                <p className="text-black text-xl font-semibold font-body">ENGAGEMENT</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Case Studies Preview */}
      <section className="py-32 bg-gradient-to-br from-red-900 via-black to-red-800 text-red-500 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-7xl font-bold mb-8 text-red-500 font-display">PORTFOLIO</h2>
            <p className="text-2xl text-red-300 max-w-2xl mx-auto font-semibold font-body">
              See how we've helped leading brands achieve exceptional results
              through strategic influencer partnerships.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-10">
            {caseStudies.map((study, index) => (
              <motion.div
                key={study.brand}
                {...fadeInUp}
                transition={{ delay: index * 0.1 }}
                className="relative overflow-hidden group cursor-pointer"
                style={{
                  clipPath:
                    index % 3 === 0
                      ? "polygon(0% 0%, 100% 0%, 85% 100%, 0% 100%)"
                      : index % 3 === 1
                      ? "polygon(15% 0%, 100% 0%, 100% 100%, 0% 100%)"
                      : "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
                }}
              >
                <div className="relative h-96 overflow-hidden">
                  <img
                    src={study.image}
                    alt={study.campaign}
                    className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <h3 className="text-3xl font-bold mb-2 text-red-500 font-display">
                      {study.brand}
                    </h3>
                    <p className="text-red-300 mb-4 text-lg font-body">
                      {study.campaign}
                    </p>
                    <p className="text-2xl font-bold text-red-400 font-display">
                      {study.metric}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            {...fadeInUp}
            transition={{ delay: 0.4 }}
            className="text-center mt-16"
          >
            <Link
              to="/case-studies"
              className="inline-flex items-center text-2xl font-bold text-red-500 hover:text-red-400 transition-colors bg-black px-8 py-4 rounded-full border-2 border-red-500 hover:border-red-400"
            >
              VIEW ALL WORK
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-gradient-to-r from-black via-red-900 to-black text-red-500 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
          <motion.div {...fadeInUp}>
            <h2 className="text-8xl font-bold mb-8 text-red-500 font-display">
              READY TO DOMINATE?
            </h2>
            <p className="text-2xl text-red-300 mb-12 leading-relaxed font-semibold font-body">
              Join the elite brands that trust us to deliver{" "}
              <span className="text-red-500 font-display">game-changing campaigns</span>
              that drive <span className="text-red-400 font-display">massive results</span>.
            </p>
            <Link
              to="/contact"
              className="bg-red-500 text-black px-16 py-8 rounded-full text-2xl font-black hover:bg-red-400 hover:shadow-2xl hover:shadow-red-500/50 transition-all duration-300 inline-flex items-center group animate-pulse-glow"
            >
              START NOW
              <ArrowRight
                className="ml-2 group-hover:translate-x-1 transition-transform"
                size={20}
              />
            </Link>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Home;
