import React from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight, Zap, Trophy, Target } from 'lucide-react';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';

const Pricing = () => {
  const plans = [
    {
      name: "Free",
      price: "$0",
      features: ["5 Practice sessions / mo", "Basic AI feedback", "Standard roles", "History tracking"],
      cta: "Get Started",
      highlight: false
    },
    {
      name: "Pro",
      price: "$19",
      features: ["Unlimited sessions", "Advanced technical review", "All engineering roles", "Live coding rounds", "Priority AI processing"],
      cta: "Go Pro",
      highlight: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      features: ["Team management", "Custom interview rubrics", "LMS integration", "Dedicated account manager", "SLA support"],
      cta: "Contact Sales",
      highlight: false
    }
  ];

  return (
    <div className="min-h-screen bg-[#020617] text-white">
      <Navbar />
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl font-black mb-6">Simple, Transparent <span className="premium-gradient-text">Pricing</span></h1>
          <p className="text-slate-400 max-w-2xl mx-auto mb-16">Choose the plan that's right for your career stage.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className={`glass-card p-10 rounded-[2.5rem] border-white/5 flex flex-col ${plan.highlight ? 'border-blue-500/50 ring-1 ring-blue-500/20' : ''}`}
              >
                {plan.highlight && (
                  <div className="bg-blue-600 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full w-fit mx-auto mb-6">
                    Most Popular
                  </div>
                )}
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center gap-1 mb-8">
                  <span className="text-4xl font-black">{plan.price}</span>
                  {plan.price !== "Custom" && <span className="text-slate-500 font-bold">/mo</span>}
                </div>
                
                <div className="space-y-4 mb-10 flex-1">
                  {plan.features.map((f, j) => (
                    <div key={j} className="flex items-center gap-3 text-sm text-slate-400">
                      <Check size={16} className="text-blue-500" />
                      {f}
                    </div>
                  ))}
                </div>

                <Link 
                  to="/signup" 
                  className={`w-full py-4 rounded-2xl font-bold transition-all ${plan.highlight ? 'bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-600/20' : 'bg-slate-800 hover:bg-slate-700'}`}
                >
                  {plan.cta}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
