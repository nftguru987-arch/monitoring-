import React, { useState, useEffect } from 'react';
import { TEXTS, Language, SystemStats } from './types';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import AiAdvisor from './components/AiAdvisor';
import DataMonitor from './components/DataMonitor';

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [language, setLanguage] = useState<Language>('en');
  const [activeTab, setActiveTab] = useState('home');
  const [scanning, setScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  
  // System Simulation State
  const [stats, setStats] = useState<SystemStats>({
    batteryLevel: 85,
    cpuTemp: 42,
    ramUsage: 68,
    junkSize: 1247,
    threats: 0,
    networkSpeed: { up: 5.2, down: 24.5 },
    dataUsed: 12.4,
    dataLimit: 50,
    is5G: false
  });

  const t = TEXTS[language];

  // Simulation Effect
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => {
        // Base network fluctuations
        let baseDown = prev.is5G ? 150 : 20;
        let baseUp = prev.is5G ? 35 : 5;
        
        // Random variance
        const newDown = Math.max(0, baseDown + (Math.random() - 0.5) * (prev.is5G ? 80 : 15));
        const newUp = Math.max(0, baseUp + (Math.random() - 0.5) * (prev.is5G ? 15 : 4));
        
        // Slow increment of data used
        const dataIncrement = (newDown / 8) / 1024 / 10; // Approx increment based on speed

        return {
          ...prev,
          batteryLevel: Math.max(20, Math.min(100, Math.floor(prev.batteryLevel + (Math.random() - 0.5) * 0.1))),
          cpuTemp: Math.max(30, Math.min(80, Math.floor(prev.cpuTemp + (Math.random() - 0.5) * 2))),
          ramUsage: Math.max(40, Math.min(95, Math.floor(prev.ramUsage + (Math.random() - 0.5) * 3))),
          networkSpeed: { 
            down: newDown, 
            up: newUp 
          },
          dataUsed: prev.dataUsed + dataIncrement
        };
      });
    }, 1000); // Updated to 1s for better network graph fluidity
    return () => clearInterval(interval);
  }, []);

  const handleScan = () => {
    setScanning(true);
    setScanProgress(0);
    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setScanning(false);
          setStats(s => ({ ...s, threats: Math.floor(Math.random() * 2) })); 
          return 100;
        }
        return prev + 2;
      });
    }, 50);
  };

  const handleClean = () => {
    setStats(prev => ({
      ...prev,
      junkSize: Math.max(0, prev.junkSize - Math.floor(Math.random() * 800 + 400))
    }));
  };

  const handleBoost = () => {
    setStats(prev => ({
      ...prev,
      ramUsage: Math.max(30, prev.ramUsage - 25)
    }));
  };

  const handleCool = () => {
    setStats(prev => ({
      ...prev,
      cpuTemp: Math.max(35, prev.cpuTemp - 15)
    }));
  };

  const updateStats = (updates: Partial<SystemStats>) => {
    setStats(prev => ({ ...prev, ...updates }));
  };

  return (
    <div className={`min-h-screen ${isDark ? 'bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800' : 'bg-gradient-to-br from-blue-50 via-white to-purple-50'} transition-colors duration-500`}>
      <Header 
        isDark={isDark} 
        setIsDark={setIsDark} 
        language={language} 
        setLanguage={setLanguage}
        t={t}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <main className="max-w-6xl mx-auto px-4 py-6">
        {activeTab === 'home' && (
          <Dashboard 
            isDark={isDark}
            t={t}
            stats={stats}
            scanning={scanning}
            scanProgress={scanProgress}
            handleScan={handleScan}
            actions={{
              clean: handleClean,
              boost: handleBoost,
              cool: handleCool
            }}
          />
        )}

        {activeTab === 'data' && (
          <DataMonitor 
            isDark={isDark} 
            t={t} 
            stats={stats}
            updateStats={updateStats}
          />
        )}

        {activeTab === 'advisor' && (
          <div className="animate-fade-in-up">
            <AiAdvisor isDark={isDark} t={t} stats={stats} />
          </div>
        )}
      </main>
    </div>
  );
}