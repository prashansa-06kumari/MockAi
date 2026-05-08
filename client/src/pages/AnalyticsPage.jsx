import React, { useState, useEffect } from 'react';
import api from '../api/api';
import { motion } from 'framer-motion';
import { 
    BarChart3, 
    TrendingUp, 
    Target, 
    Zap, 
    Trophy,
    Award,
    Calendar,
    ArrowUpRight,
    ArrowDownRight
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Analytics from '../components/Analytics';

const AnalyticsPage = () => {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        try {
            const res = await api.get('/interviews/history');
            setHistory(res.data);
        } catch (err) {
            console.error('Error fetching history:', err);
        } finally {
            setLoading(false);
        }
    };

    const avgScore = history.length > 0 
        ? (history.reduce((a, b) => a + (Number(b.score) || 0), 0) / history.length).toFixed(1) 
        : '0.0';

    const completionRate = "94%"; // Dummy metric

    return (
        <div className="min-h-screen bg-[#020617] text-white flex">
            <Sidebar />
            <main className="flex-1 p-8 overflow-y-auto">
                <div className="max-w-6xl mx-auto space-y-8">
                    <div>
                        <h1 className="text-3xl font-black tracking-tight flex items-center gap-3">
                            <BarChart3 className="text-blue-500" /> Advanced Analytics
                        </h1>
                        <p className="text-slate-400">Deep dive into your interview performance and technical growth.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        {[
                            { label: 'Overall Score', value: avgScore, sub: '+0.4 this week', icon: <Trophy className="text-yellow-400" />, trend: 'up' },
                            { label: 'Practices', value: history.length, sub: 'Total sessions', icon: <Calendar className="text-blue-400" />, trend: 'up' },
                            { label: 'Completion', value: completionRate, sub: 'Efficiency rate', icon: <Zap className="text-purple-400" />, trend: 'up' },
                            { label: 'Top Skill', value: 'React.js', sub: 'Technical strength', icon: <Target className="text-emerald-400" />, trend: 'up' },
                        ].map((stat, i) => (
                            <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                key={i} 
                                className="glass-card p-6 rounded-3xl border-white/5 space-y-4"
                            >
                                <div className="flex justify-between items-start">
                                    <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                                        {stat.icon}
                                    </div>
                                    <div className={`flex items-center gap-1 text-[10px] font-black uppercase tracking-widest ${stat.trend === 'up' ? 'text-emerald-400' : 'text-red-400'}`}>
                                        {stat.trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                                        {stat.sub}
                                    </div>
                                </div>
                                <div>
                                    <p className="text-3xl font-black">{stat.value}</p>
                                    <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">{stat.label}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-bold">Performance Visualization</h2>
                            <div className="flex gap-2">
                                <button className="px-3 py-1 rounded-lg bg-slate-900 border border-white/10 text-xs font-bold text-slate-400">7 Days</button>
                                <button className="px-3 py-1 rounded-lg bg-blue-600 text-xs font-bold text-white shadow-lg shadow-blue-600/20">30 Days</button>
                            </div>
                        </div>
                        <Analytics history={history} />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4">
                        <div className="glass-card p-8 rounded-[2rem] border-white/5 space-y-6">
                            <h3 className="font-bold">Topic Mastery</h3>
                            <div className="space-y-6">
                                {[
                                    { name: 'Data Structures', progress: 85, color: 'bg-blue-500' },
                                    { name: 'System Design', progress: 62, color: 'bg-purple-500' },
                                    { name: 'Behavioral', progress: 91, color: 'bg-emerald-500' },
                                    { name: 'Problem Solving', progress: 74, color: 'bg-yellow-500' },
                                ].map((topic, i) => (
                                    <div key={topic.name} className="space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span className="font-bold text-slate-300">{topic.name}</span>
                                            <span className="font-black text-blue-400">{topic.progress}%</span>
                                        </div>
                                        <div className="h-2 bg-slate-900 rounded-full overflow-hidden border border-white/5">
                                            <motion.div 
                                                initial={{ width: 0 }}
                                                animate={{ width: `${topic.progress}%` }}
                                                transition={{ duration: 1, delay: 0.5 + (i * 0.1) }}
                                                className={`h-full rounded-full ${topic.color}`} 
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="glass-card p-8 rounded-[2rem] border-white/5 space-y-6 flex flex-col justify-center text-center relative overflow-hidden">
                            <div className="absolute top-[-20px] right-[-20px] opacity-[0.03]">
                                <Award size={200} />
                            </div>
                            <div className="z-10 space-y-4">
                                <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-blue-600/10 border border-blue-500/20 text-blue-400 mb-2">
                                    <TrendingUp size={32} />
                                </div>
                                <h3 className="text-2xl font-black">AI Recommendations</h3>
                                <p className="text-slate-400 text-sm leading-relaxed max-w-sm mx-auto">
                                    Based on your recent practices, focusing on **System Design** concepts could improve your overall score by **12%**.
                                </p>
                                <button className="btn-primary !py-3 !px-8 text-sm mx-auto">
                                    Explore Study Guide
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AnalyticsPage;
