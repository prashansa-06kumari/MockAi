import React from 'react';
import { motion } from 'framer-motion';
import { 
  User as UserIcon, 
  Mail, 
  MapPin, 
  Link as LinkIcon, 
  Trophy, 
  Target, 
  Zap, 
  Calendar,
  Award,
  ChevronRight,
  Settings,
  Shield,
  MessageSquare
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer 
} from 'recharts';
import Sidebar from '../components/Sidebar';

const Profile = () => {
  const { user } = useAuth();

  const skillData = [
    { subject: 'Algorithms', A: 120, fullMark: 150 },
    { subject: 'System Design', A: 98, fullMark: 150 },
    { subject: 'Communication', A: 86, fullMark: 150 },
    { subject: 'React.js', A: 99, fullMark: 150 },
    { subject: 'Problem Solving', A: 85, fullMark: 150 },
    { subject: 'Node.js', A: 65, fullMark: 150 },
  ];

  return (
    <div className="min-h-screen bg-[#020617] text-white flex">
      <Sidebar />
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex justify-between items-end">
            <div>
              <h1 className="text-3xl font-black tracking-tight">Profile Settings</h1>
              <p className="text-slate-400">Manage your account and view your achievements.</p>
            </div>
            <button className="btn-secondary !py-2 !px-4 text-sm">
              <Settings size={18} /> Edit Profile
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - User Info */}
            <div className="space-y-8">
              <div className="glass-card p-8 rounded-[2rem] border-white/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4">
                  <div className="bg-blue-600/10 border border-blue-500/20 rounded-full px-3 py-1 flex items-center gap-1.5">
                    <Shield size={12} className="text-blue-400" />
                    <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Verified</span>
                  </div>
                </div>
                
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 p-1">
                    <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-4xl font-black">
                      {user?.name?.charAt(0)}
                    </div>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">{user?.name}</h2>
                    <p className="text-blue-400 font-medium">Full Stack Developer</p>
                  </div>
                  <div className="flex gap-2">
                    <div className="bg-slate-800 p-2 rounded-xl text-slate-400 hover:text-white transition-colors cursor-pointer">
                      <Mail size={18} />
                    </div>
                    <div className="bg-slate-800 p-2 rounded-xl text-slate-400 hover:text-white transition-colors cursor-pointer">
                      <LinkIcon size={18} />
                    </div>
                    <div className="bg-slate-800 p-2 rounded-xl text-slate-400 hover:text-white transition-colors cursor-pointer">
                      <MapPin size={18} />
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-white/5 grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <p className="text-2xl font-black">12</p>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Practices</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-black">8.4</p>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Avg Score</p>
                  </div>
                </div>
              </div>

              {/* Achievements */}
              <div className="glass-card p-8 rounded-[2rem] border-white/5 space-y-6">
                <h3 className="font-bold flex items-center gap-2">
                  <Trophy size={18} className="text-yellow-400" /> Achievements
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: <Zap size={16} />, label: "Fast Learner", color: "bg-blue-500/10 text-blue-400" },
                    { icon: <Award size={16} />, label: "Elite Coder", color: "bg-purple-500/10 text-purple-400" },
                    { icon: <Target size={16} />, label: "Sharp Mind", color: "bg-emerald-500/10 text-emerald-400" },
                    { icon: <Trophy size={16} />, label: "Consistent", color: "bg-orange-500/10 text-orange-400" }
                  ].map((badge, i) => (
                    <div key={i} className={`flex flex-col items-center gap-2 p-4 rounded-2xl border border-white/5 ${badge.color}`}>
                      {badge.icon}
                      <span className="text-[10px] font-bold uppercase">{badge.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Analysis & Timeline */}
            <div className="lg:col-span-2 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Radar Chart */}
                <div className="glass-card p-8 rounded-[2rem] border-white/5 h-[400px]">
                  <h3 className="text-lg font-bold mb-6">Skill Distribution</h3>
                  <ResponsiveContainer width="100%" height="85%">
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={skillData}>
                      <PolarGrid stroke="rgba(255,255,255,0.05)" />
                      <PolarAngleAxis 
                        dataKey="subject" 
                        tick={{ fill: '#64748b', fontSize: 10, fontWeight: 700 }} 
                      />
                      <PolarRadiusAxis hide domain={[0, 150]} />
                      <Radar
                        name="User"
                        dataKey="A"
                        stroke="#3b82f6"
                        fill="#3b82f6"
                        fillOpacity={0.5}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>

                {/* Weekly Progress */}
                <div className="glass-card p-8 rounded-[2rem] border-white/5 h-[400px] flex flex-col">
                  <h3 className="text-lg font-bold mb-6">Weekly Progress</h3>
                  <div className="flex-1 space-y-6 overflow-y-auto pr-2">
                    {[
                      { day: 'Monday', task: 'Algorithms Practice', status: 'Completed', score: 9.2 },
                      { day: 'Tuesday', task: 'System Design Mock', status: 'Completed', score: 8.5 },
                      { day: 'Wednesday', task: 'Behavioral Round', status: 'Pending', score: 0 },
                      { day: 'Thursday', task: 'React.js Assessment', status: 'Completed', score: 7.8 },
                      { day: 'Friday', task: 'Final Evaluation', status: 'Pending', score: 0 },
                    ].map((day, i) => (
                      <div key={i} className="flex items-center justify-between group">
                        <div className="flex items-center gap-4">
                          <div className={`w-2 h-2 rounded-full ${day.status === 'Completed' ? 'bg-emerald-500' : 'bg-slate-700'}`} />
                          <div>
                            <p className="text-sm font-bold">{day.task}</p>
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{day.day}</p>
                          </div>
                        </div>
                        {day.status === 'Completed' && (
                          <span className="text-xs font-black text-blue-400">{day.score}/10</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div className="glass-card p-8 rounded-[2rem] border-white/5">
                <h3 className="text-lg font-bold mb-8">Recent Milestones</h3>
                <div className="space-y-8 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-800">
                  {[
                    { title: 'Passed Senior Engineer Mock', date: '2 hours ago', icon: <Trophy size={12} />, color: 'bg-yellow-500' },
                    { title: 'Reached Top 5% in Algorithms', date: 'Yesterday', icon: <Target size={12} />, color: 'bg-blue-500' },
                    { title: 'Completed Communication Workshop', date: '3 days ago', icon: <MessageSquare size={12} />, color: 'bg-purple-500' },
                    { title: 'Joined MockAI Platform', date: '1 week ago', icon: <UserIcon size={12} />, color: 'bg-emerald-500' }
                  ].map((event, i) => (
                    <div key={i} className="relative pl-10 group">
                      <div className={`absolute left-0 top-1.5 w-6 h-6 rounded-full ${event.color} flex items-center justify-center text-white z-10 group-hover:scale-110 transition-transform shadow-lg`}>
                        {event.icon}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">{event.title}</p>
                        <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-1">
                          <Calendar size={12} /> {event.date}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Profile;
