import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-black/90 backdrop-blur-xl border-t border-black/20 mt-20 py-16 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Moving Gradient Waves */}
        <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 via-transparent to-red-400/10 animate-pulse"></div>
        <div className="absolute inset-0 bg-gradient-to-l from-red-600/5 via-transparent to-red-300/5 animate-pulse" style={{animationDelay: '1s'}}></div>
        
        {/* Floating Geometric Shapes */}
        <div className="absolute top-10 left-10 w-40 h-40 border-2 border-red-500/30 rounded-full animate-spin" style={{animationDuration: '20s'}}></div>
        <div className="absolute top-20 right-20 w-32 h-32 border border-red-400/25 rotate-45 animate-bounce" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-red-500/20 rounded-lg animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-10 right-1/3 w-20 h-20 border-2 border-red-300/40 rounded-full animate-ping" style={{animationDelay: '3s'}}></div>
        
        {/* Moving Lines */}
        <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-red-500/50 to-transparent animate-pulse"></div>
        <div className="absolute top-1/3 right-0 w-full h-px bg-gradient-to-l from-transparent via-red-400/30 to-transparent animate-pulse" style={{animationDelay: '2s'}}></div>
        
        {/* Floating Particles */}
        <div className="absolute top-1/4 left-1/3 w-2 h-2 bg-red-500 rounded-full animate-bounce" style={{animationDelay: '0.5s'}}></div>
        <div className="absolute top-3/4 right-1/4 w-3 h-3 bg-red-400 rounded-full animate-ping" style={{animationDelay: '1.5s'}}></div>
        <div className="absolute bottom-1/4 left-2/3 w-1.5 h-1.5 bg-red-300 rounded-full animate-pulse" style={{animationDelay: '2.5s'}}></div>
        <div className="absolute top-2/3 left-1/5 w-2.5 h-2.5 bg-red-600 rounded-full animate-bounce" style={{animationDelay: '3.5s'}}></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-8">
        <div className="text-center">
          <h2 className="text-9xl md:text-[12rem] lg:text-[15rem] font-bold text-red-500 mb-4 tracking-widest transform scale-x-150 opacity-50 w-full text-center leading-none" style={{fontFamily: 'Instrument Serif, serif'}}>
            Astruxe
          </h2>
          <p className="text-red-300 text-lg font-light max-w-2xl mx-auto leading-relaxed">
            Crafting compelling narratives that connect elite brands with top-tier creators
          </p>
          <div className="flex justify-center space-x-8 mt-12">
            <a href="#" className="p-4 bg-black/50 rounded-full text-red-500 hover:bg-red-500 hover:text-black transition-all duration-300 hover:scale-110">
              <Instagram size={24} />
            </a>
            <a href="#" className="p-4 bg-black/50 rounded-full text-red-500 hover:bg-red-500 hover:text-black transition-all duration-300 hover:scale-110">
              <Twitter size={24} />
            </a>
            <a href="#" className="p-4 bg-black/50 rounded-full text-red-500 hover:bg-red-500 hover:text-black transition-all duration-300 hover:scale-110">
              <Linkedin size={24} />
            </a>
            <a href="mailto:markus@astruxe.com" className="p-4 bg-black/50 rounded-full text-red-500 hover:bg-red-500 hover:text-black transition-all duration-300 hover:scale-110">
              <Mail size={24} />
            </a>
          </div>
        </div>
        <div className="border-t border-black/20 mt-16 pt-8 text-center">
          <p className="text-red-400 font-light text-sm">&copy; 2025 Astruxe. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
