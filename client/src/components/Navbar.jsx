import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trophy, Sparkles } from 'lucide-react';

const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 glass-morphism backdrop-blur-md border-b border-white/5"
    >
      <Link to="/" className="flex items-center gap-3 group">
        <div className="bg-blue-600 p-2 rounded-xl group-hover:scale-110 transition-transform">
          <Trophy size={24} className="text-white" />
        </div>
        <span className="text-xl font-bold tracking-tight text-white">MockAI</span>
      </Link>

      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
        <a href="#features" className="hover:text-blue-400 transition-colors">Features</a>
        <a href="#testimonials" className="hover:text-blue-400 transition-colors">Success Stories</a>
        <a href="#faq" className="hover:text-blue-400 transition-colors">FAQ</a>
        <Link to="/pricing" className="hover:text-blue-400 transition-colors">Pricing</Link>
      </div>

      <div className="flex items-center gap-4">
        <Link to="/login" className="text-sm font-bold text-slate-400 hover:text-white transition-colors">
          Sign In
        </Link>
        <Link to="/signup" className="btn-primary !py-2 !px-5 text-sm">
          Get Started <Sparkles size={16} />
        </Link>
      </div>
    </motion.nav>
  );
};

export default Navbar;
