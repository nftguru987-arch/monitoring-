import React from 'react';
import { Battery, ThermometerSun, Activity, Trash2, Zap, Cpu, Eye, Lock, Wifi, Globe, Shield } from 'lucide-react';
import { Dictionary, SystemStats } from '../types';
import StatCard from './StatCard';
import ScanSection from './ScanSection';
import ToolsGrid from './ToolsGrid';

interface DashboardProps {
  isDark: boolean;
  t: Dictionary;
  stats: SystemStats;
  scanning: boolean;
  scanProgress: number;
  handleScan: () => void;
  actions: {
    clean: () => void;
    boost: () => void;
    cool: () => void;
  };
}

const Dashboard: React.FC<DashboardProps> = ({ 
  isDark, 
  t, 
  stats, 
  scanning, 
  scanProgress, 
  handleScan,
  actions
}) => {
  
  const getStatusColor = (value: number, thresholds: { good: number, warning: number }) => {
    if (value < thresholds.good) return isDark ? 'text-green-400' : 'text-green-600';
    if (value < thresholds.warning) return isDark ? 'text-yellow-400' : 'text-yellow-600';
    return isDark ? 'text-red-400' : 'text-red-600';
  };

  const tools = [
    { icon: Trash2, title: t.cleanNow, action: actions.clean, color: 'text-orange-500' },
    { icon: Zap, title: t.boostNow, action: actions.boost, color: 'text-blue-500' },
    { icon: Cpu, title: t.coolDown, action: actions.cool, color: 'text-cyan-500' },
    { icon: Eye, title: t.privacyScanner, action: () => {}, color: 'text-purple-500' },
    { icon: Lock, title: t.appLock, action: () => {}, color: 'text-pink-500' },
    { icon: Wifi, title: t.wifiSecurity, action: () => {}, color: 'text-green-500' },
    { icon: Globe, title: 'Web Shield', action: () => {}, color: 'text-red-500' },
    { icon: Shield, title: t.optimize, action: () => { actions.clean(); actions.boost(); actions.cool(); }, color: 'text-yellow-500' },
  ];

  return (
    <div className="animate-fade-in-up">
      <ScanSection 
        scanning={scanning} 
        scanProgress={scanProgress} 
        threats={stats.threats} 
        handleScan={handleScan}
        t={t}
        isDark={isDark}
      />

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          icon={Battery}
          title={t.batteryHealth}
          value={stats.batteryLevel}
          unit="%"
          status={stats.batteryLevel > 70 ? t.good : stats.batteryLevel > 30 ? t.warning : t.critical}
          color={getStatusColor(100 - stats.batteryLevel, { good: 30, warning: 70 })} // Invert logic for battery
          isDark={isDark}
        />
        <StatCard
          icon={ThermometerSun}
          title={t.cpuTemperature}
          value={stats.cpuTemp}
          unit="°C"
          status={stats.cpuTemp < 50 ? t.good : stats.cpuTemp < 70 ? t.warning : t.critical}
          color={getStatusColor(stats.cpuTemp, { good: 50, warning: 70 })}
          isDark={isDark}
        />
        <StatCard
          icon={Activity}
          title={t.ramUsed}
          value={stats.ramUsage}
          unit="%"
          status={stats.ramUsage < 60 ? t.good : stats.ramUsage < 80 ? t.warning : t.critical}
          color={getStatusColor(stats.ramUsage, { good: 60, warning: 80 })}
          isDark={isDark}
        />
        <StatCard
          icon={Trash2}
          title={t.junkFiles}
          value={(stats.junkSize / 1000).toFixed(1)}
          unit="GB"
          status={stats.junkSize < 500 ? t.good : stats.junkSize < 1000 ? t.warning : t.critical}
          color={getStatusColor(stats.junkSize, { good: 500, warning: 1000 })}
          isDark={isDark}
        />
      </div>

      <div className="mb-4">
        <h3 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>{t.tools}</h3>
        <ToolsGrid tools={tools} isDark={isDark} />
      </div>
    </div>
  );
};

export default Dashboard;