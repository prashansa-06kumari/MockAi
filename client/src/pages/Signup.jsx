import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, User, ArrowRight, Loader2, Sparkles, Trophy, CheckCircle2 } from 'lucide-react';

const Signup = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');
        try {
            await register(name, email, password);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex bg-[#020617] text-white">
            {/* Left Side - Visuals */}
            <div className="hidden lg:flex w-1/2 relative flex-col justify-center p-20 bg-slate-950">
                <div className="glow-mesh" />
                <div className="z-10 space-y-12">
                    <Link to="/" className="flex items-center gap-3 group">
                        <div className="bg-blue-600 p-2 rounded-xl">
                            <Trophy size={24} className="text-white" />
                        </div>
                        <span className="text-2xl font-black tracking-tight">MockAI</span>
                    </Link>

                    <div className="space-y-6">
                        <h1 className="text-6xl font-black leading-tight">
                            Start your <br />
                            <span className="premium-gradient-text">Journey Today.</span>
                        </h1>
                        <p className="text-xl text-slate-400 max-w-lg leading-relaxed">
                            Join over 10,000 developers who use MockAI to sharpen their skills and land roles at world-class companies.
                        </p>
                    </div>

                    <div className="space-y-4">
                        {[
                          "Real-time AI behavioral analysis",
                          "Advanced technical scoring",
                          "Live coding assessment rounds",
                          "Personalized improvement roadmaps"
                        ].map((item, i) => (
                          <div key={i} className="flex items-center gap-3 text-slate-300">
                            <CheckCircle2 className="text-blue-500" size={20} />
                            <span className="font-medium">{item}</span>
                          </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="flex-1 flex items-center justify-center p-8 relative overflow-hidden">
                <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/5 rounded-full blur-[120px]" />
                
                <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="max-w-md w-full z-10"
                >
                    <div className="mb-10 lg:hidden text-center">
                        <Link to="/" className="inline-flex items-center gap-3">
                            <div className="bg-blue-600 p-2 rounded-xl">
                                <Trophy size={24} className="text-white" />
                            </div>
                            <span className="text-2xl font-black tracking-tight">MockAI</span>
                        </Link>
                    </div>

                    <div className="text-left mb-10">
                        <h2 className="text-4xl font-black mb-3">Create Account</h2>
                        <p className="text-slate-500 font-medium">Join thousands practicing with AI.</p>
                    </div>

                    <div className="glass-card p-8 rounded-[2rem] border-white/5 shadow-2xl">
                        <form className="space-y-6" onSubmit={handleSubmit}>
                            {error && (
                                <div className="text-red-400 text-sm text-center bg-red-400/10 py-3 rounded-xl border border-red-400/20">
                                    {error}
                                </div>
                            )}
                            
                            <div className="space-y-4">
                                <div>
                                    <label className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2 block">Full Name</label>
                                    <div className="relative">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" size={18} />
                                        <input
                                            type="text"
                                            required
                                            className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-12 py-4 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all font-medium"
                                            placeholder="John Doe"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2 block">Email Address</label>
                                    <div className="relative">
                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" size={18} />
                                        <input
                                            type="email"
                                            required
                                            className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-12 py-4 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all font-medium"
                                            placeholder="alex@example.com"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                        />
                                    </div>
                                </div>
                                
                                <div>
                                    <label className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2 block">Password</label>
                                    <div className="relative">
                                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" size={18} />
                                        <input
                                            type="password"
                                            required
                                            className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-12 py-4 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all font-medium"
                                            placeholder="ΓÇóΓÇóΓÇóΓÇóΓÇóΓÇóΓÇóΓÇó"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full btn-primary !py-4 rounded-2xl text-lg group"
                            >
                                {isLoading ? (
                                    <Loader2 className="animate-spin" size={24} />
                                ) : (
                                    <>Create Account <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} /></>
                                )}
                            </button>
                        </form>

                        <div className="mt-8 pt-8 border-t border-white/5 text-center">
                            <p className="text-slate-500 text-sm font-medium">
                                Already have an account?{' '}
                                <Link to="/login" className="text-blue-500 font-bold hover:text-blue-400 transition-colors">
                                    Sign in
                                </Link>
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Signup;
