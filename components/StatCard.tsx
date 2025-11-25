import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  icon: LucideIcon;
  title: string;
  value: number | string;
  unit?: string;
  status: string;
  color: string;
  isDark: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ 
  icon: Icon, 
  title, 
  value, 
  unit, 
  status, 
  color, 
  isDark 
}) => {
  return (
    <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'} border rounded-2xl p-4 shadow-lg transition-all hover:scale-105 hover:shadow-xl`}>
      <div className="flex items-center justify-between mb-3">
        <div className={`p-2 rounded-lg ${isDark ? 'bg-gray-700/50' : 'bg-gray-50'}`}>
          <Icon className={`w-5 h-5 ${color}`} />
        </div>
        <span className={`text-xs font-bold px-2 py-1 rounded-full ${isDark ? 'bg-gray-700' : 'bg-gray-100'} ${color}`}>
          {status}
        </span>
      </div>
      <div className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-1`}>
        {value}
        {unit && <span className="text-base ml-1 opacity-70">{unit}</span>}
      </div>
      <div className={`text-xs font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>
        {title}
      </div>
    </div>
  );
};

export default StatCard;