import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';

const Analytics = ({ history }) => {
  const chartData = history.map(item => ({
    name: new Date(item.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    score: Number(item.score) || 0,
  })).reverse();

  const skillData = [
    { name: 'Technical', score: 85, color: '#3b82f6' },
    { name: 'Communication', score: 72, color: '#8b5cf6' },
    { name: 'Problem Solving', score: 90, color: '#0ea5e9' },
    { name: 'Clarity', score: 65, color: '#f43f5e' },
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 border border-white/10 p-4 rounded-2xl shadow-2xl backdrop-blur-xl">
          <p className="text-xs font-bold text-slate-500 uppercase mb-1">{label}</p>
          <p className="text-lg font-black text-blue-400">Score: {payload[0].value}/10</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 min-h-[400px]">
      <div className="glass-card p-8 rounded-[2rem] border-white/5 h-[400px] min-w-0">
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-lg font-bold">Performance Trend</h3>
          <div className="flex gap-2">
            <span className="w-3 h-3 rounded-full bg-blue-500" />
            <span className="text-[10px] font-bold text-slate-500 uppercase">Average Score</span>
          </div>
        </div>
        <div className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#64748b', fontSize: 10, fontWeight: 600 }}
                dy={10}
              />
              <YAxis 
                hide 
                domain={[0, 10]} 
              />
              <Tooltip content={<CustomTooltip />} />
              <Area 
                type="monotone" 
                dataKey="score" 
                stroke="#3b82f6" 
                strokeWidth={4}
                fillOpacity={1} 
                fill="url(#colorScore)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-card p-8 rounded-[2rem] border-white/5 h-[400px] min-w-0">
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-lg font-bold">Skill Analysis</h3>
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Percentile Ranking</span>
        </div>
        <div className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={skillData} layout="vertical" margin={{ left: -20 }}>
              <XAxis type="number" hide domain={[0, 100]} />
              <YAxis 
                dataKey="name" 
                type="category" 
                axisLine={false} 
                tickLine={false}
                tick={{ fill: '#f8fafc', fontSize: 11, fontWeight: 700 }}
                width={100}
              />
              <Tooltip cursor={{ fill: 'transparent' }} content={() => null} />
              <Bar dataKey="score" radius={[0, 10, 10, 0]} barSize={12}>
                {skillData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
