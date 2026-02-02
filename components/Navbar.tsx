import React, { useState, useEffect } from 'react';
import { motion, useScroll } from 'framer-motion';
import { Menu } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { assets } from '../src/constants';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  const location = useLocation();

  // Always solid background on non-home pages if desired, or handle via scroll
  // For now, keep scroll logic but maybe force background if not home?
  // Let's keep it simple: consistent behavior.

  useEffect(() => {
    return scrollY.onChange((latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);

  const isHome = location.pathname === '/';

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || !isHome ? 'bg-white/90 backdrop-blur-md border-b border-gray-100 py-4 shadow-sm' : 'bg-transparent py-6'
        }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <img src={assets.logo} alt="Kaayoo" className="h-8 w-auto" />
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Home</Link>
          <Link to="/about" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">About</Link>
          <Link to="/technology" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Technology</Link>
          <Link to="/solutions" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Solutions</Link>
          <Link to="/partners" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Partners</Link>
          <Link to="/faq" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">FAQ</Link>
          <Link to="/contact" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Contact</Link>
        </div>

        {/* CTA */}
        <div className="hidden md:block">
          <Link to="/contact">
            <button className="bg-black text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-green-600 transition-colors shadow-lg shadow-gray-200">
              Order Now
            </button>
          </Link>
        </div>

        {/* Mobile Menu Icon (Placeholder) */}
        <div className="md:hidden text-slate-900">
          <Menu />
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;