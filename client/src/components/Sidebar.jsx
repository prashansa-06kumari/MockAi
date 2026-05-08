import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
    LayoutDashboard, 
    History as HistoryIcon, 
    BarChart3, 
    User as UserIcon, 
    Settings as SettingsIcon, 
    LogOut,
    Trophy
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { logout } = useAuth();

    const menuItems = [
        { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/dashboard' },
        { icon: <HistoryIcon size={20} />, label: 'History', path: '/history' },
        { icon: <BarChart3 size={20} />, label: 'Analytics', path: '/analytics' },
        { icon: <UserIcon size={20} />, label: 'Profile', path: '/profile' },
        { icon: <SettingsIcon size={20} />, label: 'Settings', path: '/settings' },
    ];

    return (
        <aside className="hidden md:flex w-64 flex-col border-r border-slate-800 p-6 space-y-8 bg-slate-950/50 backdrop-blur-xl sticky top-0 h-screen">
            <div 
                onClick={() => navigate('/')}
                className="flex items-center gap-3 px-2 cursor-pointer group"
            >
                <div className="bg-blue-600 p-2 rounded-xl group-hover:scale-110 transition-transform shadow-lg shadow-blue-600/20">
                    <Trophy size={24} className="text-white" />
                </div>
                <span className="text-xl font-bold tracking-tight">MockAI</span>
            </div>

            <nav className="flex-1 space-y-2">
                {menuItems.map((item) => (
                    <button 
                        key={item.path}
                        onClick={() => navigate(item.path)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                            location.pathname === item.path 
                            ? 'bg-blue-600/10 text-blue-400 font-bold border border-blue-500/20' 
                            : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
                        }`}
                    >
                        <span className={`${location.pathname === item.path ? 'text-blue-400' : 'text-slate-500 group-hover:text-slate-300'}`}>
                            {item.icon}
                        </span>
                        {item.label}
                    </button>
                ))}
            </nav>

            <div className="pt-6 border-t border-slate-800">
                <button 
                    onClick={logout}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-400/10 transition-all duration-200 group"
                >
                    <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" /> 
                    Logout
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
