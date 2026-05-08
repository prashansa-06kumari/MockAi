import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/api';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    PlusCircle, 
    History, 
    LogOut, 
    Award, 
    BarChart3, 
    Briefcase, 
    Trophy, 
    Calendar,
    ChevronRight,
    Search,
    User as UserIcon,
    Settings,
    LayoutDashboard,
    Loader2
} from 'lucide-react';
import AIAvatar from '../components/AIAvatar';
import Sidebar from '../components/Sidebar';
import Analytics from '../components/Analytics';

const Dashboard = () => {
    const { user, logout } = useAuth();
    const [history, setHistory] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [role, setRole] = useState('');
    const [difficulty, setDifficulty] = useState('Intermediate');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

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

    const handleStartInterview = async () => {
        setLoading(true);
        try {
            const res = await api.post('/interviews/start', { role, difficulty });
            navigate(`/interview/${res.data.interviewId}`, { state: { questions: res.data.questions } });
        } catch (err) {
            console.error('Error starting interview:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#020617] text-white flex">
            <Sidebar />

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto">
                {/* Header */}
                <header className="sticky top-0 z-20 glass border-b border-slate-800 px-8 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-4 bg-slate-900/50 border border-slate-800 px-4 py-2 rounded-xl w-96">
                        <Search size={18} className="text-slate-500" />
                        <input 
                            type="text" 
                            placeholder="Search interviews..." 
                            className="bg-transparent border-none outline-none text-sm w-full"
                        />
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-bold">{user?.name}</p>
                            <p className="text-xs text-slate-400">{user?.email}</p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center font-bold border-2 border-slate-800">
                            {user?.name?.charAt(0)}
                        </div>
                    </div>
                </header>

                <div className="p-8 space-y-8 max-w-7xl mx-auto">
                    {/* Hero Section */}
                    <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="lg:col-span-2 glass p-8 rounded-3xl relative overflow-hidden flex flex-col md:flex-row items-center gap-8 min-h-[240px]"
                        >
                            <div className="flex-shrink-0">
                                <AIAvatar />
                            </div>
                            <div className="z-10 space-y-4 flex-1">
                                <h2 className="text-3xl font-bold">Ready to ace your next <br /> interview, {user?.name?.split(' ')[0]}?</h2>
                                <p className="text-slate-400 max-w-md">I'm your AI Interviewer. I've prepared some practice sessions tailored to your goals. Shall we begin?</p>
                                <button 
                                    onClick={() => setShowModal(true)}
                                    className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold transition-all shadow-lg shadow-blue-600/20"
                                >
                                    <PlusCircle size={20} /> Start New Practice
                                </button>
                            </div>
                            <div className="absolute right-[-20px] bottom-[-20px] opacity-10">
                                <Trophy size={200} />
                            </div>
                        </motion.div>

                        <div className="grid grid-cols-1 gap-4">
                            <motion.div 
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 }}
                                className="glass p-6 rounded-3xl flex items-center gap-4"
                            >
                                <div className="bg-blue-500/20 p-3 rounded-2xl">
                                    <History className="text-blue-400" size={24} />
                                </div>
                                <div>
                                    <p className="text-2xl font-bold">{history.length}</p>
                                    <p className="text-sm text-slate-400">Total Practices</p>
                                </div>
                            </motion.div>
                            <motion.div 
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.2 }}
                                className="glass p-6 rounded-3xl flex items-center gap-4"
                            >
                                <div className="bg-yellow-500/20 p-3 rounded-2xl">
                                    <Award className="text-yellow-400" size={24} />
                                </div>
                                <div>
                                    <p className="text-2xl font-bold">
                                        {history.length > 0 ? (history.reduce((a, b) => a + (Number(b.score) || 0), 0) / history.length).toFixed(1) : '0'}
                                    </p>
                                    <p className="text-sm text-slate-400">Average Score</p>
                                </div>
                            </motion.div>
                        </div>
                    </section>

                    {/* Analytics and Recent Activity */}
                    <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2">
                            <Analytics history={history} />
                        </div>
                        <div className="glass p-6 rounded-3xl space-y-6">
                            <div className="flex justify-between items-center">
                                <h3 className="font-bold flex items-center gap-2">
                                    <Calendar size={18} className="text-blue-400" /> Recent Activity
                                </h3>
                                <button className="text-xs text-blue-400 hover:underline">View All</button>
                            </div>
                            <div className="space-y-4">
                                {history.slice(0, 4).map((item) => (
                                    <div key={item.interview_id} className="flex items-center justify-between p-3 rounded-2xl hover:bg-slate-800/50 transition-colors cursor-pointer group">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center">
                                                <Briefcase size={18} className="text-slate-400" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold truncate max-w-[120px]">{item.selected_role}</p>
                                                <p className="text-xs text-slate-500">{new Date(item.created_at).toLocaleDateString()}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm font-bold text-blue-400">{item.score}/10</span>
                                            <ChevronRight size={16} className="text-slate-600 group-hover:text-slate-400 transition-colors" />
                                        </div>
                                    </div>
                                ))}
                                {history.length === 0 && (
                                    <div className="text-center py-8">
                                        <p className="text-sm text-slate-500">No activity yet</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </section>

                    {/* History Table */}
                    <section className="glass rounded-3xl overflow-hidden">
                        <div className="p-6 border-b border-slate-800 flex justify-between items-center">
                            <h3 className="font-bold flex items-center gap-2">
                                <History size={18} className="text-blue-400" /> Practice History
                            </h3>
                            <div className="flex gap-2">
                                <button className="px-3 py-1 text-xs rounded-lg bg-slate-800 border border-slate-700">Filter</button>
                                <button className="px-3 py-1 text-xs rounded-lg bg-slate-800 border border-slate-700">Export</button>
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-slate-900/50 text-slate-500 text-xs uppercase tracking-wider">
                                        <th className="py-4 px-6 font-medium">Job Role</th>
                                        <th className="py-4 px-6 font-medium">Difficulty</th>
                                        <th className="py-4 px-6 font-medium">Score</th>
                                        <th className="py-4 px-6 font-medium">Date</th>
                                        <th className="py-4 px-6 font-medium text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm">
                                    {history.map((item) => (
                                        <tr key={item.interview_id} className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors">
                                            <td className="py-4 px-6">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
                                                        <Briefcase size={14} className="text-blue-400" />
                                                    </div>
                                                    <span className="font-bold">{item.selected_role}</span>
                                                </div>
                                            </td>
                                            <td className="py-4 px-6">
                                                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                                    item.difficulty === 'Easy' ? 'bg-green-500/10 text-green-500 border border-green-500/20' :
                                                    item.difficulty === 'Hard' ? 'bg-red-500/10 text-red-500 border border-red-500/20' :
                                                    'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20'
                                                }`}>
                                                    {item.difficulty}
                                                </span>
                                            </td>
                                            <td className="py-4 px-6">
                                                <div className="flex items-center gap-2">
                                                    <div className="flex-1 h-1.5 w-16 bg-slate-800 rounded-full overflow-hidden">
                                                        <div 
                                                            className={`h-full rounded-full ${Number(item.score) >= 7 ? 'bg-green-500' : Number(item.score) >= 4 ? 'bg-yellow-500' : 'bg-red-500'}`} 
                                                            style={{ width: `${(item.score || 0) * 10}%` }}
                                                        />
                                                    </div>
                                                    <span className="font-bold text-slate-300">{item.score}/10</span>
                                                </div>
                                            </td>
                                            <td className="py-4 px-6 text-slate-500 font-medium">
                                                {new Date(item.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                            </td>
                                            <td className="py-4 px-6 text-right">
                                                <div className="flex justify-end gap-2">
                                                    <button 
                                                        onClick={() => navigate(`/results/${item.interview_id}`)}
                                                        className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold transition-colors"
                                                    >
                                                        Review
                                                    </button>
                                                    <button 
                                                        onClick={() => navigate(`/coding/${item.interview_id}`)}
                                                        className="px-4 py-1.5 rounded-lg bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 border border-blue-500/20 text-xs font-bold transition-colors"
                                                    >
                                                        Code
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                    {history.length === 0 && (
                                        <tr>
                                            <td colSpan="5" className="py-12 text-center text-slate-500 italic">
                                                No practice sessions found. Start your first one today!
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </div>
            </main>

            {/* Modal */}
            <AnimatePresence>
                {showModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowModal(false)}
                            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        />
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="bg-slate-900 w-full max-w-md p-8 rounded-3xl border border-slate-800 shadow-2xl z-10"
                        >
                            <div className="mb-6">
                                <h2 className="text-2xl font-bold text-white mb-2">Practice Setup</h2>
                                <p className="text-slate-400 text-sm">Tell us what you're preparing for.</p>
                            </div>
                            
                            <div className="space-y-6">
                                <div>
                                    <label className="text-slate-300 text-sm font-bold block mb-2">Job Role</label>
                                    <div className="relative">
                                        <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                        <input 
                                            type="text"
                                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-10 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                                            placeholder="e.g. Senior Frontend Engineer"
                                            value={role}
                                            onChange={(e) => setRole(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="text-slate-300 text-sm font-bold block mb-2">Experience Level</label>
                                    <div className="grid grid-cols-3 gap-2">
                                        {['Easy', 'Intermediate', 'Hard'].map((lvl) => (
                                            <button
                                                key={lvl}
                                                onClick={() => setDifficulty(lvl)}
                                                className={`py-2.5 rounded-xl text-xs font-bold border transition-all ${
                                                    difficulty === lvl 
                                                    ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-600/20' 
                                                    : 'bg-slate-950 border-slate-800 text-slate-500 hover:border-slate-700'
                                                }`}
                                            >
                                                {lvl}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            
                            <div className="mt-8 flex gap-3">
                                <button 
                                    onClick={() => setShowModal(false)}
                                    className="flex-1 px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 transition-colors font-bold text-sm"
                                >
                                    Cancel
                                </button>
                                <button 
                                    onClick={handleStartInterview}
                                    disabled={!role || loading}
                                    className="flex-1 px-4 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-bold text-sm shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2"
                                >
                                    {loading ? <Loader2 className="animate-spin" size={18} /> : 'Generate Questions'}
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Dashboard;
