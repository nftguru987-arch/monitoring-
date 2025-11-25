import React, { useState, useEffect, useRef } from 'react';
import { Wifi, ArrowDown, ArrowUp, Smartphone, Settings, Activity, Youtube, Instagram, Facebook, Globe, Music, Save } from 'lucide-react';
import { Dictionary, SystemStats } from '../types';

interface DataMonitorProps {
  isDark: boolean;
  t: Dictionary;
  stats: SystemStats;
  updateStats: (updates: Partial<SystemStats>) => void;
}

const DataMonitor: React.FC<DataMonitorProps> = ({ isDark, t, stats, updateStats }) => {
  const [history, setHistory] = useState<number[]>(new Array(30).fill(0));
  const [apps, setApps] = useState([
    { name: 'Instagram', icon: Instagram, usage: 2.4, restricted: false, color: 'text-pink-500' },
    { name: 'YouTube', icon: Youtube, usage: 1.8, restricted: false, color: 'text-red-500' },
    { name: 'Chrome', icon: Globe, usage: 0.9, restricted: false, color: 'text-blue-500' },
    { name: 'Spotify', icon: Music, usage: 0.5, restricted: true, color: 'text-green-500' },
    { name: 'Facebook', icon: Facebook, usage: 1.2, restricted: false, color: 'text-blue-600' },
  ]);
  const [editingLimit, setEditingLimit] = useState(false);
  const [tempLimit, setTempLimit] = useState(stats.dataLimit);

  // Update history for graph based on download speed
  useEffect(() => {
    setHistory(prev => {
      const newHistory = [...prev.slice(1), stats.networkSpeed.down];
      return newHistory;
    });
  }, [stats.networkSpeed]);

  const toggleAppRestriction = (index: number) => {
    setApps(prev => prev.map((app, i) => i === index ? { ...app, restricted: !app.restricted } : app));
  };

  const handleSaveLimit = () => {
    updateStats({ dataLimit: tempLimit });
    setEditingLimit(false);
  };

  // Generate SVG path for the graph
  const maxSpeed = 100; // Normalizing factor for graph
  const getPath = (data: number[]) => {
    const points = data.map((val, i) => {
      const x = (i / (data.length - 1)) * 100;
      const y = 100 - (Math.min(val, maxSpeed) / maxSpeed) * 100;
      return `${x},${y}`;
    });
    return `M 0,100 L ${points.join(' L ')} L 100,100 Z`;
  };

  const getLinePath = (data: number[]) => {
    const points = data.map((val, i) => {
      const x = (i / (data.length - 1)) * 100;
      const y = 100 - (Math.min(val, maxSpeed) / maxSpeed) * 100;
      return `${x},${y}`;
    });
    return `M ${points.join(' L ')}`;
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Real-time Network Graph */}
      <div className={`rounded-3xl p-6 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border shadow-xl relative overflow-hidden`}>
         <div className="flex justify-between items-center mb-6 relative z-10">
            <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${isDark ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-100 text-blue-600'}`}>
                    <Activity className="w-6 h-6" />
                </div>
                <div>
                    <h2 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{t.network_speed}</h2>
                    <div className="flex items-center gap-2">
                        <span className={`text-xs px-2 py-0.5 rounded-full ${stats.is5G ? 'bg-purple-500 text-white' : 'bg-gray-500 text-white'}`}>
                            {stats.is5G ? '5G UC' : '4G LTE'}
                        </span>
                        <span className={`text-xs ${isDark ? 'text-green-400' : 'text-green-600'} animate-pulse`}>Live</span>
                    </div>
                </div>
            </div>
            <div className="flex gap-4">
                <div className="text-right">
                    <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{t.download}</p>
                    <p className={`text-xl font-bold font-mono ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                        {stats.networkSpeed.down.toFixed(1)} <span className="text-xs">Mbps</span>
                    </p>
                </div>
                <div className="text-right">
                    <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{t.upload}</p>
                    <p className={`text-xl font-bold font-mono ${isDark ? 'text-purple-400' : 'text-purple-600'}`}>
                        {stats.networkSpeed.up.toFixed(1)} <span className="text-xs">Mbps</span>
                    </p>
                </div>
            </div>
         </div>

         {/* Graph Area */}
         <div className="h-48 w-full relative">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                {/* Gradient Definition */}
                <defs>
                    <linearGradient id="grid-gradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.5" />
                        <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                    </linearGradient>
                </defs>
                
                {/* Grid Lines */}
                {[20, 40, 60, 80].map(y => (
                    <line key={y} x1="0" y1={y} x2="100" y2={y} stroke={isDark ? '#374151' : '#E5E7EB'} strokeWidth="0.2" />
                ))}

                {/* Data Area */}
                <path d={getPath(history)} fill="url(#grid-gradient)" className="transition-all duration-300 ease-linear" />
                {/* Line */}
                <path d={getLinePath(history)} fill="none" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-all duration-300 ease-linear" />
            </svg>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Data Configuration Card */}
        <div className={`rounded-3xl p-6 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border shadow-lg`}>
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <Smartphone className={`w-6 h-6 ${isDark ? 'text-purple-400' : 'text-purple-600'}`} />
                    <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{t.sim_config}</h3>
                </div>
            </div>

            <div className="space-y-6">
                {/* Data Usage Progress */}
                <div>
                    <div className="flex justify-between text-sm mb-2">
                        <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>{t.data_usage}</span>
                        <span className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                            {stats.dataUsed.toFixed(1)} GB / {stats.dataLimit} GB
                        </span>
                    </div>
                    <div className={`h-3 rounded-full overflow-hidden ${isDark ? 'bg-gray-700' : 'bg-gray-100'}`}>
                        <div 
                            className={`h-full rounded-full ${stats.dataUsed > stats.dataLimit * 0.9 ? 'bg-red-500' : 'bg-blue-500'}`}
                            style={{ width: `${Math.min((stats.dataUsed / stats.dataLimit) * 100, 100)}%` }}
                        />
                    </div>
                </div>

                {/* Limit Configuration */}
                <div className={`p-4 rounded-xl ${isDark ? 'bg-gray-750 border border-gray-700' : 'bg-gray-50 border border-gray-100'}`}>
                    <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                        {t.monthly_limit} (GB)
                    </label>
                    <div className="flex gap-2">
                        <input 
                            type="number" 
                            value={tempLimit}
                            onChange={(e) => {
                                setTempLimit(Number(e.target.value));
                                setEditingLimit(true);
                            }}
                            className={`flex-1 px-3 py-2 rounded-lg outline-none transition-all ${
                                isDark 
                                ? 'bg-gray-900 text-white border-gray-600 focus:border-blue-500' 
                                : 'bg-white text-gray-900 border-gray-200 focus:border-blue-500'
                            } border`}
                        />
                        {editingLimit && (
                            <button 
                                onClick={handleSaveLimit}
                                className="px-3 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
                            >
                                <Save className="w-5 h-5" />
                            </button>
                        )}
                    </div>
                </div>

                {/* Toggles */}
                <div className="flex items-center justify-between">
                    <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>{t.enable_5g}</span>
                    <button 
                        onClick={() => updateStats({ is5G: !stats.is5G })}
                        className={`w-12 h-6 rounded-full transition-colors relative ${stats.is5G ? 'bg-purple-600' : 'bg-gray-400'}`}
                    >
                        <div className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${stats.is5G ? 'translate-x-6' : ''}`} />
                    </button>
                </div>

                <div className="flex items-center justify-between">
                    <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>{t.data_saver}</span>
                    <button className={`w-12 h-6 rounded-full transition-colors relative bg-gray-400`}>
                        <div className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform`} />
                    </button>
                </div>
            </div>
        </div>

        {/* App Data Usage List */}
        <div className={`rounded-3xl p-6 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border shadow-lg`}>
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <Settings className={`w-6 h-6 ${isDark ? 'text-orange-400' : 'text-orange-600'}`} />
                    <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{t.app_usage}</h3>
                </div>
            </div>

            <div className="space-y-4">
                {apps.map((app, index) => (
                    <div key={index} className={`flex items-center justify-between p-3 rounded-xl transition-colors ${isDark ? 'hover:bg-gray-700/50' : 'hover:bg-gray-50'}`}>
                        <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-gray-100'}`}>
                                <app.icon className={`w-5 h-5 ${app.color}`} />
                            </div>
                            <div>
                                <p className={`font-medium ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>{app.name}</p>
                                <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{app.usage} GB</p>
                            </div>
                        </div>
                        
                        <div className="flex items-center gap-3">
                            <span className={`text-xs font-medium ${app.restricted ? 'text-red-500' : 'text-green-500'}`}>
                                {app.restricted ? 'Restricted' : 'Allowed'}
                            </span>
                            <button 
                                onClick={() => toggleAppRestriction(index)}
                                className={`w-10 h-5 rounded-full transition-colors relative ${!app.restricted ? 'bg-blue-500' : 'bg-gray-400'}`}
                            >
                                <div className={`absolute top-1 left-1 bg-white w-3 h-3 rounded-full transition-transform ${!app.restricted ? 'translate-x-5' : ''}`} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            
            <button className={`w-full mt-6 py-3 rounded-xl font-medium border border-dashed ${
                isDark 
                ? 'border-gray-600 text-gray-400 hover:bg-gray-700 hover:text-white' 
                : 'border-gray-300 text-gray-500 hover:bg-gray-50 hover:text-gray-900'
            } transition-all`}>
                {t.configure} More Apps
            </button>
        </div>
      </div>
    </div>
  );
};

export default DataMonitor;