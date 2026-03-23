import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import MagneticButton from './animations/MagneticButton';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled ? 'py-4' : 'py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className={`backdrop-blur-xl bg-white/70 border border-slate-200/50 flex items-center justify-between transition-all duration-500 ${
          isScrolled ? 'rounded-full px-6 py-3 shadow-lg shadow-slate-200/50' : 'rounded-3xl px-8 py-4 shadow-sm'
        }`}>

          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <img src="/skillizee-logo.png" alt="Skillizee Logo" className="h-8 md:h-10 object-contain" />
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex flex-1 justify-center items-center space-x-8">
            {['Curriculum', 'Audience', 'Pricing'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-slate-600 hover:text-slate-900 font-medium transition-colors relative group text-sm"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-sea transition-all group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center">
            <MagneticButton>
              <button className="bg-slate-900 text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-slate-800 transition-colors shadow-md">
                Get Started
              </button>
            </MagneticButton>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-900 focus:outline-none p-2"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 w-full px-4 mt-2"
        >
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-6 border border-slate-200 shadow-xl flex flex-col space-y-4">
            {['Curriculum', 'Audience', 'Pricing'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-slate-600 hover:text-brand-sea font-bold text-lg"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <button className="w-full mt-4 bg-brand-sea text-white px-6 py-4 rounded-xl font-bold">
              Get Started
            </button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
