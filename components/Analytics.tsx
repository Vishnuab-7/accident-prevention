
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from 'recharts';

const data = [
  { name: 'Mon', accidents: 2, pred: 3, traffic: 45 },
  { name: 'Tue', accidents: 1, pred: 2, traffic: 52 },
  { name: 'Wed', accidents: 4, pred: 3, traffic: 48 },
  { name: 'Thu', accidents: 2, pred: 4, traffic: 61 },
  { name: 'Fri', accidents: 6, pred: 5, traffic: 89 },
  { name: 'Sat', accidents: 3, pred: 3, traffic: 72 },
  { name: 'Sun', accidents: 1, pred: 1, traffic: 35 },
];

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444'];

const Analytics: React.FC = () => {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto h-full overflow-y-auto custom-scrollbar">
      <header>
        <h1 className="text-3xl font-bold text-white">Advanced Analytics & Forecasting</h1>
        <p className="text-slate-400">Long-term performance metrics and predictive modeling outcomes.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-slate-800/50 border border-slate-700 p-8 rounded-3xl">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold text-white">Incident Rate vs. AI Prediction</h3>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1.5">
                <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                <span className="text-[10px] text-slate-400 uppercase font-bold">Actual</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                <span className="text-[10px] text-slate-400 uppercase font-bold">Predicted</span>
              </div>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '12px' }}
                  itemStyle={{ fontSize: '12px' }}
                />
                <Bar dataKey="accidents" fill="#6366f1" radius={[4, 4, 0, 0]} />
                <Bar dataKey="pred" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-800/50 border border-slate-700 p-8 rounded-3xl">
          <h3 className="text-xl font-bold text-white mb-8">Traffic Flow Density Peaks</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorTraffic" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '12px' }}
                />
                <Area type="monotone" dataKey="traffic" stroke="#6366f1" fillOpacity={1} fill="url(#colorTraffic)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:col-span-2">
           <div className="bg-slate-800/50 border border-slate-700 p-8 rounded-3xl">
            <h3 className="text-xl font-bold text-white mb-6">Risk Attribution by Type</h3>
            <div className="flex items-center">
              <div className="h-64 flex-1">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Weather', value: 35 },
                        { name: 'Speeding', value: 40 },
                        { name: 'Distraction', value: 15 },
                        { name: 'Maintenance', value: 10 },
                      ]}
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-4 pr-4">
                {[
                  { label: 'Weather', val: '35%', color: 'bg-indigo-500' },
                  { label: 'Speeding', val: '40%', color: 'bg-emerald-500' },
                  { label: 'Distraction', val: '15%', color: 'bg-amber-500' },
                  { label: 'Vehicle', val: '10%', color: 'bg-rose-500' },
                ].map((l, i) => (
                  <div key={i} className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-sm ${l.color}`}></div>
                    <span className="text-xs text-slate-400 font-medium">{l.label}</span>
                    <span className="text-xs text-white font-bold ml-auto">{l.val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 p-8 rounded-3xl flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Annual Savings Forecast</h3>
              <p className="text-slate-400 text-sm mb-6">SafeGuard implementation results in significant social & financial impact reduction.</p>
            </div>
            <div className="space-y-6">
              {[
                { label: 'Insurance Payouts Reduct.', value: '$2.4M', progress: 78, color: 'emerald' },
                { label: 'Property Damage Avoidance', value: '$1.8M', progress: 62, color: 'indigo' },
                { label: 'Medical Cost Reduction', value: '$4.1M', progress: 91, color: 'blue' },
              ].map((s, i) => (
                <div key={i}>
                  <div className="flex justify-between mb-2">
                    <span className="text-xs text-slate-300 font-medium">{s.label}</span>
                    <span className="text-sm font-black text-white">{s.value}</span>
                  </div>
                  <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div className={`h-full bg-${s.color}-500 transition-all duration-1000 ease-out`} style={{ width: `${s.progress}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
