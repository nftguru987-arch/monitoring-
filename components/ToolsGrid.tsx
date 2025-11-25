import React from 'react';
import { LucideIcon } from 'lucide-react';
import { Dictionary } from '../types';

interface ToolButtonProps {
  icon: LucideIcon;
  title: string;
  action: () => void;
  color: string;
  isDark: boolean;
}

const ToolButton: React.FC<ToolButtonProps> = ({ icon: Icon, title, action, color, isDark }) => (
  <button
    onClick={action}
    className={`
      ${isDark ? 'bg-gray-800 hover:bg-gray-700 border-gray-700' : 'bg-white hover:bg-gray-50 border-gray-100'} 
      border rounded-xl p-4 shadow-lg transition-all hover:scale-105 active:scale-95 
      flex flex-col items-center justify-center gap-3 min-h-[120px]
    `}
  >
    <div className={`p-3 rounded-full ${isDark ? 'bg-gray-900' : 'bg-gray-100'}`}>
        <Icon className={`w-6 h-6 ${color}`} />
    </div>
    <span className={`text-xs font-semibold text-center ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
        {title}
    </span>
  </button>
);

interface ToolsGridProps {
  tools: Array<{
    icon: LucideIcon;
    title: string;
    action: () => void;
    color: string;
  }>;
  isDark: boolean;
}

const ToolsGrid: React.FC<ToolsGridProps> = ({ tools, isDark }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {tools.map((tool, index) => (
        <ToolButton
          key={index}
          icon={tool.icon}
          title={tool.title}
          action={tool.action}
          color={tool.color}
          isDark={isDark}
        />
      ))}
    </div>
  );
};

export default ToolsGrid;