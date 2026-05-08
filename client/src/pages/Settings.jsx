import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
    Settings as SettingsIcon, 
    User, 
    Bell, 
    Lock, 
    Globe, 
    Shield, 
    CreditCard,
    Save,
    CheckCircle2
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';

const Settings = () => {
    const { user } = useAuth();
    const [saved, setSaved] = useState(false);

    const handleSave = () => {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    return (
        <div className="min-h-screen bg-[#020617] text-white flex">
            <Sidebar />
            <main className="flex-1 p-8 overflow-y-auto">
                <div className="max-w-4xl mx-auto space-y-8">
                    <div className="flex justify-between items-end">
                        <div>
                            <h1 className="text-3xl font-black tracking-tight flex items-center gap-3">
                                <SettingsIcon className="text-blue-500" /> Settings
                            </h1>
                            <p className="text-slate-400">Manage your account settings and preferences.</p>
                        </div>
                        <button 
                            onClick={handleSave}
                            className="btn-primary !py-2.5 !px-6 text-sm flex items-center gap-2"
                        >
                            {saved ? <CheckCircle2 size={18} /> : <Save size={18} />}
                            {saved ? 'Changes Saved' : 'Save Changes'}
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Navigation Tabs */}
                        <div className="space-y-2">
                            {[
                                { icon: <User size={18} />, label: 'Profile Information', active: true },
                                { icon: <Bell size={18} />, label: 'Notifications' },
                                { icon: <Lock size={18} />, label: 'Security & Password' },
                                { icon: <Globe size={18} />, label: 'Language & Region' },
                                { icon: <Shield size={18} />, label: 'Privacy Policy' },
                                { icon: <CreditCard size={18} />, label: 'Billing & Plans' },
                            ].map((tab) => (
                                <button 
                                    key={tab.label}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-bold ${
                                        tab.active 
                                        ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20' 
                                        : 'text-slate-500 hover:bg-slate-900 hover:text-slate-300'
                                    }`}
                                >
                                    {tab.icon} {tab.label}
                                </button>
                            ))}
                        </div>

                        {/* Content Area */}
                        <div className="md:col-span-2 space-y-8">
                            <div className="glass-card p-8 rounded-[2rem] border-white/5 space-y-8">
                                <section className="space-y-6">
                                    <h3 className="font-bold text-lg border-b border-white/5 pb-4">Personal Details</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Full Name</label>
                                            <input 
                                                type="text" 
                                                defaultValue={user?.name}
                                                className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Email Address</label>
                                            <input 
                                                type="email" 
                                                defaultValue={user?.email}
                                                className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                                            />
                                        </div>
                                    </div>
                                </section>

                                <section className="space-y-6">
                                    <h3 className="font-bold text-lg border-b border-white/5 pb-4">Preferences</h3>
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between p-4 bg-slate-950 rounded-2xl border border-white/5">
                                            <div>
                                                <p className="text-sm font-bold">Email Notifications</p>
                                                <p className="text-xs text-slate-500">Receive weekly performance summaries.</p>
                                            </div>
                                            <div className="w-12 h-6 bg-blue-600 rounded-full relative cursor-pointer">
                                                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between p-4 bg-slate-950 rounded-2xl border border-white/5">
                                            <div>
                                                <p className="text-sm font-bold">Voice Synthesis</p>
                                                <p className="text-xs text-slate-500">Enable AI to read questions aloud.</p>
                                            </div>
                                            <div className="w-12 h-6 bg-blue-600 rounded-full relative cursor-pointer">
                                                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between p-4 bg-slate-950 rounded-2xl border border-white/5 opacity-50">
                                            <div>
                                                <p className="text-sm font-bold">Public Profile</p>
                                                <p className="text-xs text-slate-500">Allow others to see your achievements.</p>
                                            </div>
                                            <div className="w-12 h-6 bg-slate-800 rounded-full relative cursor-pointer">
                                                <div className="absolute left-1 top-1 w-4 h-4 bg-slate-600 rounded-full" />
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                <section className="pt-4">
                                    <button className="text-xs font-black uppercase tracking-widest text-red-500 hover:text-red-400 transition-colors">
                                        Deactivate Account
                                    </button>
                                </section>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Settings;
