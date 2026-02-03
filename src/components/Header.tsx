import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Case Studies', path: '/case-studies' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div
        className={`w-full px-8 py-6 transition-all duration-300 backdrop-blur-xl bg-black/10 border border-black/20 rounded-2xl mx-4 mt-4 shadow-2xl ${
          isScrolled
            ? 'bg-black/30 shadow-black/50'
            : 'bg-black/5'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center space-x-3 text-red-500 transition-colors"
          >
            <div className="p-3 bg-red-500 rounded-full animate-pulse-glow">
              <Zap size={28} className="text-black" />
            </div>
            <span className="text-3xl font-bold text-red-500">
              Astruxe<span className="text-red-300"></span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-10">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`font-medium text-lg transition-all duration-200 relative px-6 py-3 rounded-full ${
                  location.pathname === item.path
                    ? 'bg-red-500 text-black shadow-lg' // always black when active
                    : 'text-red-500 hover:text-red-300 hover:bg-red-500/10'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-3 rounded-full transition-colors text-red-500 hover:bg-red-500/20"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden mt-6 pt-6 border-t border-black/20 bg-black/10 rounded-xl p-4 backdrop-blur-xl"
          >
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setIsMenuOpen(false)}
                className={`block py-3 px-4 font-medium transition-colors duration-200 rounded-full mb-2 ${
                  location.pathname === item.path
                    ? 'bg-red-500 text-black' // always black when active
                    : 'text-red-500 hover:text-red-300 hover:bg-red-500/10'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </motion.nav>
        )}
      </div>
    </motion.header>
  );
};

export default Header;
