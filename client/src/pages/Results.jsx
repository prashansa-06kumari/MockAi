import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/api';
import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { 
    CheckCircle2, 
    AlertCircle, 
    ArrowLeft, 
    Star, 
    Award, 
    MessageSquare, 
    Target,
    Zap,
    Trophy,
    Share2,
    Download,
    ChevronDown,
    ChevronUp,
    Sparkles,
    Lightbulb
} from 'lucide-react';

import Sidebar from '../components/Sidebar';

const Results = () => {
    const { interviewId } = useParams();
    const [results, setResults] = useState(null);
    const [loading, setLoading] = useState(true);
    const [expandedIndex, setExpandedIndex] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        fetchResults();
    }, [interviewId]);

    const fetchResults = async () => {
        try {
            const res = await api.get(`/interviews/results/${interviewId}`);
            setResults(res.data);
        } catch (err) {
            console.error('Error fetching results:', err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return (
        <div className="min-h-screen bg-[#0f172a] text-white flex flex-col items-center justify-center">
            <Loader2 className="animate-spin text-blue-500 mb-4" size={48} />
            <p className="text-slate-400 font-medium">Compiling AI Evaluation...</p>
        </div>
    );

    const getScoreColor = (score) => {
        if (score >= 8) return 'text-green-500';
        if (score >= 5) return 'text-yellow-500';
        return 'text-red-500';
    };

    const getScoreBg = (score) => {
        if (score >= 8) return 'bg-green-500/10 border-green-500/20';
        if (score >= 5) return 'bg-yellow-500/10 border-yellow-500/20';
        return 'bg-red-500/10 border-red-500/20';
    };

    return (
        <div className="min-h-screen bg-[#020617] text-white flex">
            <Sidebar />
            <main className="flex-1 p-4 md:p-8 overflow-y-auto">
                <div className="max-w-5xl mx-auto space-y-8">
                {/* Header Actions */}
                <div className="flex justify-between items-center">
                    <button 
                        onClick={() => navigate('/')}
                        className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors font-medium"
                    >
                        <ArrowLeft size={18} /> Dashboard
                    </button>
                    <div className="flex gap-2">
                        <button className="p-2 hover:bg-slate-800 rounded-xl transition-colors text-slate-400">
                            <Share2 size={18} />
                        </button>
                        <button className="p-2 hover:bg-slate-800 rounded-xl transition-colors text-slate-400">
                            <Download size={18} />
                        </button>
                    </div>
                </div>

                {/* Hero Results Card */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass p-8 rounded-[2rem] border border-white/5 shadow-2xl relative overflow-hidden"
                >
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8 z-10 relative">
                        <div className="space-y-4 text-center md:text-left">
                            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-blue-600/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest">
                                <Award size={14} /> Performance Report
                            </div>
                            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Practice Complete!</h1>
                            <p className="text-slate-400 max-w-md">You've successfully finished your AI-guided interview. Here's your detailed performance breakdown.</p>
                        </div>

                        <div className="flex flex-col items-center justify-center bg-blue-600/10 border border-blue-500/20 p-8 rounded-[2.5rem] min-w-[200px] shadow-inner">
                            <span className="text-xs text-blue-400 font-bold uppercase tracking-[0.2em] mb-2">Overall Score</span>
                            <div className="flex items-baseline gap-1">
                                <span className="text-7xl font-black text-blue-500">{results?.overallScore}</span>
                                <span className="text-xl text-slate-500 font-bold">/10</span>
                            </div>
                            <div className="mt-4 flex gap-1">
                                {[1, 2, 3, 4, 5].map((s) => (
                                    <Star 
                                        key={s} 
                                        size={14} 
                                        fill={s <= Math.round(results?.overallScore / 2) ? 'currentColor' : 'none'} 
                                        className={s <= Math.round(results?.overallScore / 2) ? 'text-yellow-500' : 'text-slate-700'} 
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                    {/* Background Graphic */}
                    <div className="absolute right-[-20px] top-[-20px] opacity-[0.03]">
                        <Trophy size={300} />
                    </div>
                </motion.div>

                {/* AI Performance Insights (GOLD) */}
                {results?.performanceInsights && (
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="glass p-8 rounded-[2rem] border border-blue-500/20 bg-blue-600/[0.02] shadow-2xl relative overflow-hidden"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <div className="bg-blue-600/20 p-2 rounded-xl">
                                <Sparkles className="text-blue-400" size={24} />
                            </div>
                            <h2 className="text-2xl font-bold">AI Performance Insights</h2>
                        </div>
                        <div className="prose prose-invert max-w-none text-slate-300">
                            <ReactMarkdown
                                components={{
                                    h3: ({node, ...props}) => <h3 className="text-lg font-bold text-white mt-6 mb-2 flex items-center gap-2" {...props} />,
                                    ul: ({node, ...props}) => <ul className="space-y-2 list-none p-0" {...props} />,
                                    li: ({node, ...props}) => (
                                        <li className="flex items-start gap-3" {...props}>
                                            <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                                            <span>{props.children}</span>
                                        </li>
                                    ),
                                    p: ({node, ...props}) => <p className="leading-relaxed mb-4" {...props} />
                                }}
                            >
                                {results.performanceInsights}
                            </ReactMarkdown>
                        </div>
                    </motion.div>
                )}

                {/* Quick Insights */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="glass p-6 rounded-3xl border border-white/5 flex items-center gap-4">
                        <div className="bg-green-500/20 p-3 rounded-2xl">
                            <Target className="text-green-500" size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-slate-400">Accuracy</p>
                            <p className="text-xl font-bold">{Math.round(results?.overallScore * 10)}%</p>
                        </div>
                    </div>
                    <div className="glass p-6 rounded-3xl border border-white/5 flex items-center gap-4">
                        <div className="bg-purple-500/20 p-3 rounded-2xl">
                            <Zap className="text-purple-500" size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-slate-400">Level</p>
                            <p className="text-xl font-bold">Professional</p>
                        </div>
                    </div>
                    <div className="glass p-6 rounded-3xl border border-white/5 flex items-center gap-4">
                        <div className="bg-blue-500/20 p-3 rounded-2xl">
                            <MessageSquare className="text-blue-500" size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-slate-400">Communication</p>
                            <p className="text-xl font-bold">High</p>
                        </div>
                    </div>
                </div>

                {/* Detailed Feedback List */}
                <div className="space-y-6 pt-4">
                    <h2 className="text-2xl font-bold px-2">Question Breakdown</h2>
                    {results?.questions.map((item, index) => (
                        <motion.div 
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="glass rounded-[2rem] border border-white/5 overflow-hidden transition-all duration-300"
                        >
                            <div 
                                onClick={() => setExpandedIndex(expandedIndex === index ? -1 : index)}
                                className="p-6 md:p-8 cursor-pointer hover:bg-white/[0.02] transition-colors flex items-center justify-between gap-4"
                            >
                                <div className="flex items-start gap-6">
                                    <div className={`mt-1 w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm ${getScoreBg(item.score)} ${getScoreColor(item.score)}`}>
                                        {item.score}
                                    </div>
                                    <div className="space-y-1">
                                        <h3 className="text-lg font-bold leading-tight pr-4">
                                            {item.question_text}
                                        </h3>
                                        <div className="flex items-center gap-3 text-xs font-medium text-slate-500">
                                            <span className="flex items-center gap-1 uppercase tracking-wider">
                                                <Target size={12} /> Technical Score: {item.score}/10
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="text-slate-600">
                                    {expandedIndex === index ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
                                </div>
                            </div>

                            {expandedIndex === index && (
                                <motion.div 
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    className="px-8 pb-8 pt-2 space-y-6"
                                >
                                    <div className="space-y-2">
                                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Your Response</span>
                                        <div className="bg-slate-950/50 p-6 rounded-2xl border border-white/5 text-slate-300 leading-relaxed italic shadow-inner">
                                            "{item.user_answer}"
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">AI Expert Analysis</span>
                                        <div className="flex gap-4 p-6 rounded-2xl bg-blue-600/[0.03] border border-blue-500/10">
                                            <div className="mt-1">
                                                {item.score >= 7 ? <CheckCircle2 className="text-green-500" size={20} /> : <AlertCircle className="text-yellow-500" size={20} />}
                                            </div>
                                            <p className="text-slate-300 leading-relaxed">{item.AI_feedback}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </motion.div>
                    ))}
                </div>

                {/* Footer Action */}
                <div className="pt-8 text-center pb-12">
                    <button 
                        onClick={() => navigate('/')}
                        className="px-12 py-4 bg-blue-600 hover:bg-blue-500 rounded-2xl font-bold shadow-xl shadow-blue-600/20 transition-all active:scale-95"
                    >
                        Return to Dashboard
                    </button>
                </div>
                </div>
            </main>
        </div>
    );
};

const Loader2 = ({ className, size }) => (
    <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
        className={className}
    >
        <Zap size={size} />
    </motion.div>
);

export default Results;
