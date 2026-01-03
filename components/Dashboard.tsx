
import React, { useState, useEffect } from 'react';
import { analyzeRisk } from '../services/geminiService';
import { RiskAnalysis, RiskLevel, TrafficAlert } from '../types';

const Dashboard: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [analysis, setAnalysis] = useState<RiskAnalysis | null>(null);
  const [alerts, setAlerts] = useState<TrafficAlert[]>([
    { id: '1', timestamp: '2 mins ago', type: 'CONGESTION', severity: 'WARNING', location: 'Main & 5th Ave', message: 'Heavy buildup detected at intersection.' },
    { id: '2', timestamp: '15 mins ago', type: 'HAZARD', severity: 'DANGER', location: 'Hwy 101 Exit 4', message: 'Slippery road conditions reported.' },
  ]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await analyzeRisk({
          weather: 'Rainy',
          time: '18:30 (Evening Rush Hour)',
          trafficVolume: 85,
          locationContext: 'Downtown business district, high pedestrian activity.'
        });
        setAnalysis(result);
      } catch (error) {
        console.error("Failed to fetch risk analysis:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const getRiskColor = (level?: RiskLevel) => {
    switch (level) {
      case RiskLevel.CRITICAL: return 'text-red-500 bg-red-500/10 border-red-500/20';
      case RiskLevel.HIGH: return 'text-orange-500 bg-orange-500/10 border-orange-500/20';
      case RiskLevel.MODERATE: return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
      default: return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
    }
  };

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">System Overview</h1>
          <p className="text-slate-400">Real-time predictive insights and safety metrics.</p>
        </div>
        <div className="flex space-x-3">
          <button className="px-4 py-2 bg-slate-800 text-slate-300 rounded-lg hover:bg-slate-700 transition-colors flex items-center space-x-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            <span>Export Data</span>
          </button>
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 transition-colors">
            Generate Report
          </button>
        </div>
      </header>

      {/* Hero Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Active Cameras', value: '1,248', trend: '+12%', color: 'indigo' },
          { label: 'Incidents Today', value: '4', trend: '-25%', color: 'emerald' },
          { label: 'Avg Speed', value: '42 mph', trend: '-2%', color: 'amber' },
          { label: 'System Uptime', value: '99.99%', trend: 'Stable', color: 'blue' },
        ].map((stat, i) => (
          <div key={i} className="bg-slate-800/50 border border-slate-700 p-6 rounded-2xl">
            <p className="text-sm font-medium text-slate-400 uppercase tracking-wider">{stat.label}</p>
            <div className="mt-2 flex items-baseline justify-between">
              <h3 className="text-2xl font-bold text-white">{stat.value}</h3>
              <span className={`text-xs font-semibold px-2 py-1 rounded-full ${stat.trend.startsWith('+') ? 'text-rose-400 bg-rose-400/10' : 'text-emerald-400 bg-emerald-400/10'}`}>
                {stat.trend}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Risk Score Panel */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden">
            <div className="p-6 border-b border-slate-700 bg-slate-800/30 flex justify-between items-center">
              <h2 className="text-xl font-bold text-white flex items-center">
                <svg className="w-5 h-5 mr-2 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Current Risk Analysis
              </h2>
              {loading && <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-indigo-500"></div>}
            </div>
            
            <div className="p-8">
              {analysis ? (
                <div className="flex flex-col md:flex-row gap-10">
                  <div className="flex-shrink-0 flex flex-col items-center justify-center space-y-4">
                    <div className="relative w-40 h-40">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-700" />
                        <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="8" fill="transparent" 
                          strokeDasharray={440}
                          strokeDashoffset={440 - (440 * analysis.score) / 100}
                          className={`${getRiskColor(analysis.level).split(' ')[0]} transition-all duration-1000 ease-out`}
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-4xl font-black text-white">{analysis.score}</span>
                        <span className="text-xs text-slate-500 uppercase">Score</span>
                      </div>
                    </div>
                    <span className={`px-4 py-1 rounded-full text-sm font-bold border ${getRiskColor(analysis.level)}`}>
                      {analysis.level} RISK
                    </span>
                  </div>

                  <div className="flex-1 space-y-6">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-3">Core Prediction</h3>
                      <p className="text-slate-300 leading-relaxed text-lg italic">"{analysis.explanation}"</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2">Risk Factors</h3>
                        <ul className="space-y-2">
                          {analysis.factors.map((f, i) => (
                            <li key={i} className="flex items-center text-sm text-slate-400">
                              <span className="w-1.5 h-1.5 bg-rose-500 rounded-full mr-2"></span>
                              {f}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="bg-indigo-500/5 border border-indigo-500/20 rounded-xl p-4">
                        <h3 className="text-xs font-semibold text-indigo-400 uppercase tracking-widest mb-2">Recommendation</h3>
                        <p className="text-sm text-indigo-100/80 leading-snug">{analysis.recommendation}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="h-64 flex items-center justify-center text-slate-500">
                  Analyzing real-time telemetry...
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-2xl">
              <h3 className="text-lg font-bold text-white mb-4">Traffic Density (Last 6h)</h3>
              <div className="h-40 flex items-end justify-between space-x-2">
                {[45, 67, 89, 72, 54, 38, 55, 78, 92, 85, 60, 44].map((h, i) => (
                  <div key={i} className="flex-1 bg-indigo-600/40 hover:bg-indigo-500 transition-all rounded-t-sm" style={{ height: `${h}%` }}></div>
                ))}
              </div>
              <div className="flex justify-between mt-2 text-[10px] text-slate-500 font-medium">
                <span>12:00</span>
                <span>15:00</span>
                <span>18:00</span>
                <span>Now</span>
              </div>
            </div>
            <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-2xl">
              <h3 className="text-lg font-bold text-white mb-4">Weather Impact Matrix</h3>
              <div className="space-y-4">
                {[
                  { type: 'Visibility', impact: 'Low (12%)', color: 'bg-emerald-500' },
                  { type: 'Road Friction', impact: 'Severe (65%)', color: 'bg-rose-500' },
                  { type: 'Wind Gusts', impact: 'Moderate (30%)', color: 'bg-amber-500' },
                ].map((item, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-400">{item.type}</span>
                      <span className="text-white font-medium">{item.impact}</span>
                    </div>
                    <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
                      <div className={`${item.color} h-full transition-all duration-500`} style={{ width: item.impact.split('(')[1].split('%')[0] + '%' }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Live Alerts Panel */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-2xl flex flex-col max-h-[700px]">
          <div className="p-6 border-b border-slate-700 bg-slate-800/30 flex justify-between items-center">
            <h2 className="text-xl font-bold text-white">Live Alerts</h2>
            <span className="bg-rose-500 text-white text-[10px] font-black px-2 py-0.5 rounded uppercase">Real-time</span>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
            {alerts.map((alert) => (
              <div key={alert.id} className={`p-4 rounded-xl border-l-4 ${
                alert.severity === 'DANGER' ? 'bg-rose-500/5 border-rose-500' : 'bg-amber-500/5 border-amber-500'
              }`}>
                <div className="flex justify-between items-start mb-1">
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                    alert.severity === 'DANGER' ? 'bg-rose-500 text-white' : 'bg-amber-500 text-black'
                  }`}>
                    {alert.type}
                  </span>
                  <span className="text-[10px] text-slate-500">{alert.timestamp}</span>
                </div>
                <h4 className="text-sm font-bold text-slate-200 mt-1">{alert.location}</h4>
                <p className="text-xs text-slate-400 mt-1">{alert.message}</p>
              </div>
            ))}
            <button className="w-full py-3 text-sm font-medium text-slate-500 hover:text-white transition-colors border-t border-slate-700 mt-4">
              View History
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
