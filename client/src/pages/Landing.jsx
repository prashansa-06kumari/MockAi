import React from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  Sparkles, 
  Zap, 
  Target, 
  Trophy, 
  CheckCircle2, 
  MessageSquare, 
  Code, 
  ShieldCheck,
  Star,
  ChevronDown
} from 'lucide-react';
import AIAvatar from '../components/AIAvatar';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Landing = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="min-h-screen bg-grid">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div className="glow-mesh" />
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-bold mb-8"
          >
            <Sparkles size={16} /> Powered by Gemini 1.5 Flash
          </motion.div>
          
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black mb-6 tracking-tight leading-[1.1]"
          >
            Master Technical <br />
            <span className="premium-gradient-text">Interviews with AI</span>
          </motion.h1>
          
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            The world's most advanced AI-powered mock interview platform. 
            Get real-time feedback, technical scoring, and personalized roadmaps to land your dream job.
          </motion.p>
          
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/dashboard" className="btn-primary text-lg px-8 py-4">
              Start Free Practice <ArrowRight size={20} />
            </Link>
            <a href="#features" className="btn-secondary text-lg px-8 py-4">
              View Features
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 border-t border-white/5 pt-12"
          >
            {[
              { label: "Practice Sessions", value: "50k+" },
              { label: "Success Rate", value: "92%" },
              { label: "Interview Topics", value: "200+" },
              { label: "AI Accuracy", value: "99.9%" }
            ].map((stat, i) => (
              <motion.div key={i} variants={itemVariants} className="text-center">
                <p className="text-3xl font-black text-white mb-1">{stat.value}</p>
                <p className="text-sm text-slate-500 font-medium uppercase tracking-widest">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-4 bg-slate-950/50">
        <div className="max-w-7xl mx-auto">
          {/* AI Avatar Feature Showcase */}
          <div className="mb-32 flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-6">
                <Sparkles size={14} /> New Feature
              </div>
              <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight">
                Meet your Interactive <br />
                <span className="premium-gradient-text">AI Interviewer.</span>
              </h2>
              <p className="text-xl text-slate-400 mb-8 leading-relaxed">
                Experience a lifelike interview with our animated AI companion. It listens, speaks, and analyzes your responses in real-time, creating a more natural and engaging practice environment.
              </p>
              <ul className="space-y-4 mb-10">
                {[
                  "Natural Voice Interaction",
                  "Dynamic Emotional Response",
                  "Real-time Behavioral Analysis",
                  "Contextual Follow-up Questions"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-300">
                    <div className="w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center">
                      <Zap size={12} className="text-blue-400" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/signup" className="btn-primary inline-flex">
                Get Started Now <ChevronRight size={20} />
              </Link>
            </div>
            <div className="lg:w-1/2 order-1 lg:order-2 flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-blue-500/20 blur-[100px] rounded-full" />
                <div className="glass-card p-12 md:p-20 rounded-[3rem] relative z-10 border-blue-500/20">
                   <AIAvatar isSpeaking={true} />
                   <div className="mt-8 p-4 bg-slate-950/80 rounded-2xl border border-white/5 text-center">
                      <p className="text-sm italic text-slate-400">"Tell me about a challenging technical problem you solved recently..."</p>
                   </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Engineered for Success</h2>
            <p className="text-slate-400">Everything you need to crush your next interview.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <MessageSquare className="text-blue-400" />,
                title: "AI Behavioral Practice",
                desc: "Context-aware questions that adapt to your role and experience level."
              },
              {
                icon: <Code className="text-purple-400" />,
                title: "Live Coding Rounds",
                desc: "Full-featured IDE with real-time AI code review and execution results."
              },
              {
                icon: <Target className="text-emerald-400" />,
                title: "Precision Scoring",
                desc: "Detailed technical evaluation based on industry standards and best practices."
              },
              {
                icon: <Zap className="text-yellow-400" />,
                title: "Instant Feedback",
                desc: "No more waiting. Get actionable insights immediately after your session."
              },
              {
                icon: <ShieldCheck className="text-indigo-400" />,
                title: "Skill Roadmap",
                desc: "Personalized learning paths based on your performance and weaknesses."
              },
              {
                icon: <Star className="text-pink-400" />,
                title: "Expert Insights",
                desc: "Compare your answers with AI-generated 'perfect' responses."
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="glass-card p-8 rounded-[2rem] border-white/5 hover:border-blue-500/30 transition-all group"
              >
                <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Loved by Engineers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Alex Rivera",
                role: "Software Engineer @ Google",
                text: "MockAI's feedback was spot-on. It helped me identify gaps in my system design explanations that I never noticed before."
              },
              {
                name: "Sarah Chen",
                role: "Frontend Developer @ Vercel",
                text: "The live coding rounds are incredible. Having an AI explain where my logic could be more efficient changed how I code."
              },
              {
                name: "Marcus Thorne",
                role: "Full Stack Lead @ Stripe",
                text: "The most realistic interview practice I've ever used. The AI behavioral questions felt exactly like a real technical screening."
              }
            ].map((t, i) => (
              <div key={i} className="glass-card p-8 rounded-3xl border-white/5 italic text-slate-300">
                <div className="flex gap-1 text-yellow-500 mb-6">
                  {[1,2,3,4,5].map(s => <Star key={s} size={16} fill="currentColor" />)}
                </div>
                <p className="mb-8">"{t.text}"</p>
                <div className="flex items-center gap-4 not-italic">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500" />
                  <div>
                    <p className="font-bold text-white text-sm">{t.name}</p>
                    <p className="text-xs text-slate-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto glass-card p-12 md:p-20 rounded-[3rem] text-center border-blue-500/20 relative overflow-hidden">
          <div className="glow-mesh opacity-50" />
          <h2 className="text-4xl md:text-5xl font-black mb-6">Ready to land your dream job?</h2>
          <p className="text-slate-400 mb-10 max-w-xl mx-auto">Join 10,000+ engineers practicing with AI and getting hired at top tech companies.</p>
          <Link to="/signup" className="btn-primary text-xl px-12 py-5 mx-auto w-fit">
            Get Started for Free <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      <footer className="py-12 px-8 border-t border-white/5 text-center text-slate-500 text-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <Trophy size={20} className="text-blue-600" />
            <span className="font-bold text-white">MockAI</span>
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
          <p>© 2026 MockAI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
