import React, { useState, useEffect } from 'react';
import api from '../api/api';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
    History as HistoryIcon, 
    Briefcase, 
    ChevronRight, 
    Search, 
    Filter,
    Calendar
} from 'lucide-react';
import Sidebar from '../components/Sidebar';

const History = () => {
    const [history, setHistory] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        try {
            const res = await api.get('/interviews/history');
            setHistory(res.data);
        } catch (err) {
            console.error('Error fetching history:', err);
        }
    };

    const filteredHistory = history.filter(item => 
        item.selected_role.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-[#020617] text-white flex">
            <Sidebar />
            <main className="flex-1 p-8 overflow-y-auto">
                <div className="max-w-6xl mx-auto space-y-8">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-black tracking-tight flex items-center gap-3">
                                <HistoryIcon className="text-blue-500" /> Practice History
                            </h1>
                            <p className="text-slate-400">Review and analyze all your past interview sessions.</p>
                        </div>
                        <div className="flex items-center gap-3 bg-slate-900/50 border border-white/5 px-4 py-2 rounded-2xl w-full md:w-80">
                            <Search size={18} className="text-slate-500" />
                            <input 
                                type="text" 
                                placeholder="Search by role..." 
                                className="bg-transparent border-none outline-none text-sm w-full"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="glass-card rounded-[2.5rem] overflow-hidden border-white/5">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-slate-900/50 text-slate-500 text-xs uppercase tracking-widest font-black">
                                        <th className="py-5 px-8">Interview Role</th>
                                        <th className="py-5 px-8">Difficulty</th>
                                        <th className="py-5 px-8">Performance</th>
                                        <th className="py-5 px-8">Date</th>
                                        <th className="py-5 px-8 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm divide-y divide-white/5">
                                    {filteredHistory.map((item, i) => (
                                        <motion.tr 
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: i * 0.05 }}
                                            key={item.interview_id} 
                                            className="hover:bg-white/[0.02] transition-colors group"
                                        >
                                            <td className="py-5 px-8">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                                                        <Briefcase size={18} className="text-blue-400" />
                                                    </div>
                                                    <span className="font-bold text-slate-200">{item.selected_role}</span>
                                                </div>
                                            </td>
                                            <td className="py-5 px-8">
                                                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                                                    item.difficulty === 'Easy' ? 'bg-green-500/10 text-green-500 border-green-500/20' :
                                                    item.difficulty === 'Hard' ? 'bg-red-500/10 text-red-500 border-red-500/20' :
                                                    'bg-yellow-500/10 text-yellow-500 border-yellow-500/20'
                                                }`}>
                                                    {item.difficulty}
                                                </span>
                                            </td>
                                            <td className="py-5 px-8">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex-1 h-1.5 w-20 bg-slate-800 rounded-full overflow-hidden">
                                                        <div 
                                                            className={`h-full rounded-full ${Number(item.score) >= 7 ? 'bg-green-500' : Number(item.score) >= 4 ? 'bg-yellow-500' : 'bg-red-500'}`} 
                                                            style={{ width: `${(item.score || 0) * 10}%` }}
                                                        />
                                                    </div>
                                                    <span className="font-black text-slate-300">{item.score}/10</span>
                                                </div>
                                            </td>
                                            <td className="py-5 px-8 text-slate-500 font-medium">
                                                <div className="flex items-center gap-2">
                                                    <Calendar size={14} />
                                                    {new Date(item.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                                </div>
                                            </td>
                                            <td className="py-5 px-8 text-right">
                                                <div className="flex justify-end gap-2">
                                                    <button 
                                                        onClick={() => navigate(`/results/${item.interview_id}`)}
                                                        className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold transition-all active:scale-95"
                                                    >
                                                        Review
                                                    </button>
                                                    <button 
                                                        onClick={() => navigate(`/coding/${item.interview_id}`)}
                                                        className="px-4 py-2 rounded-xl bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 border border-blue-500/20 text-xs font-bold transition-all active:scale-95"
                                                    >
                                                        Code
                                                    </button>
                                                </div>
                                            </td>
                                        </motion.tr>
                                    ))}
                                    {filteredHistory.length === 0 && (
                                        <tr>
                                            <td colSpan="5" className="py-20 text-center text-slate-500 italic">
                                                No practice sessions found matching your search.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default History;
