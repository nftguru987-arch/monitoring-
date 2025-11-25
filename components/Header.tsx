import React from 'react';
import { Shield, Sun, Moon, Globe } from 'lucide-react';
import { Dictionary } from '../types';

interface HeaderProps {
  isDark: boolean;
  setIsDark: (val: boolean) => void;
  language: 'en' | 'bn';
  setLanguage: (val: 'en' | 'bn') => void;
  t: Dictionary;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Header: React.FC<HeaderProps> = ({ 
  isDark, 
  setIsDark, 
  language, 
  setLanguage, 
  t,
  activeTab,
  setActiveTab
}) => {
  return (
    <div className={`${isDark ? 'bg-gray-900/80 border-gray-800' : 'bg-white/80 border-gray-200'} backdrop-blur-xl sticky top-0 z-50 border-b transition-all duration-300`}>
      <div className="max-w-6xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between mb-4 md:mb-0">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="relative">
                <Shield className={`w-8 h-8 ${isDark ? 'text-blue-500' : 'text-blue-600'}`} />
                <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-gray-900"></div>
            </div>
            <h1 className={`text-xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>{t.appName}</h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsDark(!isDark)}
              className={`p-2.5 rounded-xl transition-all duration-200 ${
                isDark 
                ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              aria-label="Toggle Theme"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setLanguage(language === 'en' ? 'bn' : 'en')}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl font-semibold text-sm transition-all duration-200 ${
                isDark 
                ? 'bg-gray-800 text-blue-400 hover:bg-gray-700' 
                : 'bg-gray-100 text-blue-600 hover:bg-gray-200'
              }`}
            >
              <Globe className="w-4 h-4" />
              {language === 'en' ? 'বাংলা' : 'English'}
            </button>
          </div>
        </div>

        {/* Mobile/Desktop Navigation Tabs */}
        <div className="flex gap-1 md:gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-hide md:justify-center md:mt-2">
            {[
                { id: 'home', label: t.home },
                { id: 'data', label: t.data },
                { id: 'advisor', label: t.advisor },
            ].map((tab) => (
                <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`
                        px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap
                        ${activeTab === tab.id 
                            ? isDark 
                                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
                                : 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                            : isDark 
                                ? 'text-gray-400 hover:text-white hover:bg-gray-800' 
                                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                        }
                    `}
                >
                    {tab.label}
                </button>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Header;