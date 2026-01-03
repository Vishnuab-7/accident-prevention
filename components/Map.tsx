
import React, { useState } from 'react';

const Map: React.FC = () => {
  const [selectedHotspot, setSelectedHotspot] = useState<string | null>(null);

  const hotspots = [
    { id: 'h1', x: '30%', y: '40%', level: 'HIGH', label: 'Bridge Intersection', description: 'Blind spot + high merging speed.' },
    { id: 'h2', x: '65%', y: '25%', level: 'MODERATE', label: 'Downtown Plaza', description: 'High pedestrian density.' },
    { id: 'h3', x: '50%', y: '75%', level: 'CRITICAL', label: 'North Curve', description: 'Frequent icing area.' },
    { id: 'h4', x: '15%', y: '80%', level: 'LOW', label: 'Suburban Route', description: 'School zone monitoring.' },
  ];

  const getColor = (level: string) => {
    switch (level) {
      case 'CRITICAL': return 'fill-rose-500 stroke-rose-400';
      case 'HIGH': return 'fill-orange-500 stroke-orange-400';
      case 'MODERATE': return 'fill-yellow-500 stroke-yellow-400';
      default: return 'fill-emerald-500 stroke-emerald-400';
    }
  };

  return (
    <div className="h-full p-8 flex flex-col space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-white">Geographic Risk Hotspots</h1>
        <p className="text-slate-400">Spatial clustering of historical and predictive accident zones.</p>
      </header>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 bg-slate-900 border border-slate-800 rounded-3xl relative overflow-hidden shadow-2xl">
          {/* Mock Map Background */}
          <div className="absolute inset-0 bg-[#0a0f1e]">
            <svg className="w-full h-full opacity-20" viewBox="0 0 800 600">
              <path d="M0,100 L800,100 M0,200 L800,200 M0,300 L800,300 M0,400 L800,400 M0,500 L800,500" stroke="#475569" strokeWidth="1" />
              <path d="M100,0 L100,600 M200,0 L200,600 M300,0 L300,600 M400,0 L400,600 M500,0 L500,600 M600,0 L600,600 M700,0 L700,600" stroke="#475569" strokeWidth="1" />
              <path d="M50,50 Q150,150 100,250 T200,450" fill="none" stroke="#6366f1" strokeWidth="2" strokeDasharray="5,5" />
              <path d="M700,50 C600,150 500,100 400,300 S100,400 50,550" fill="none" stroke="#6366f1" strokeWidth="2" strokeDasharray="5,5" />
            </svg>
          </div>

          {/* Interactive Hotspots */}
          <div className="absolute inset-0">
            {hotspots.map((h) => (
              <div
                key={h.id}
                className="absolute cursor-pointer group"
                style={{ top: h.y, left: h.x, transform: 'translate(-50%, -50%)' }}
                onClick={() => setSelectedHotspot(h.id)}
              >
                <div className={`relative flex items-center justify-center w-12 h-12`}>
                  <div className={`absolute inset-0 rounded-full animate-ping opacity-25 ${getColor(h.level).split(' ')[0]}`}></div>
                  <div className={`w-4 h-4 rounded-full border-2 ${getColor(h.level)} shadow-lg shadow-black/50 transition-transform duration-300 group-hover:scale-150`}></div>
                </div>
                {selectedHotspot === h.id && (
                  <div className="absolute top-12 left-1/2 -translate-x-1/2 w-48 bg-slate-800 border border-slate-700 p-3 rounded-xl shadow-2xl z-10 animate-in fade-in slide-in-from-top-2">
                    <h4 className="text-white font-bold text-sm">{h.label}</h4>
                    <p className="text-slate-400 text-[10px] mt-1">{h.description}</p>
                    <div className="mt-2 pt-2 border-t border-slate-700 flex justify-between">
                      <span className="text-[10px] font-bold text-indigo-400">VIEW CAMERA</span>
                      <span className="text-[10px] font-bold text-rose-400">{h.level}</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Map Controls */}
          <div className="absolute bottom-6 right-6 flex flex-col space-y-2">
            {['+', '-'].map(c => (
              <button key={c} className="w-10 h-10 bg-slate-800/80 backdrop-blur border border-slate-700 text-white rounded-lg hover:bg-slate-700 transition-all font-bold">
                {c}
              </button>
            ))}
          </div>

          {/* Legend */}
          <div className="absolute bottom-6 left-6 bg-slate-800/80 backdrop-blur border border-slate-700 p-4 rounded-xl flex flex-col space-y-2">
            <h5 className="text-[10px] font-bold text-slate-500 uppercase">Risk Legend</h5>
            {[
              { label: 'Critical', color: 'bg-rose-500' },
              { label: 'High', color: 'bg-orange-500' },
              { label: 'Moderate', color: 'bg-yellow-500' },
              { label: 'Low', color: 'bg-emerald-500' },
            ].map(l => (
              <div key={l.label} className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${l.color}`}></div>
                <span className="text-[10px] text-slate-300 font-medium">{l.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6 overflow-y-auto custom-scrollbar pr-2">
          <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-2xl">
            <h3 className="text-lg font-bold text-white mb-4">Route Optimization</h3>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">
              AI has calculated safer alternative routes bypassing current high-risk clusters.
            </p>
            <button className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-sm font-bold transition-all">
              Apply Re-routing
            </button>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-4">Live Traffic Feed</h3>
            <div className="space-y-4">
              {[
                { time: '18:42', event: 'Congestion', loc: 'Downtown', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
                { time: '18:35', event: 'Hazard Clear', loc: 'Hwy 101', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
                { time: '18:20', event: 'Lane Closure', loc: 'North Curve', icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z' },
              ].map((item, i) => (
                <div key={i} className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-700 flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                    </svg>
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-[10px] text-slate-500 font-medium">{item.time}</span>
                      <span className="text-xs font-bold text-slate-200">{item.event}</span>
                    </div>
                    <p className="text-[10px] text-slate-400">{item.loc}</p>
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

export default Map;
