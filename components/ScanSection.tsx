import React from 'react';
import { Shield, AlertTriangle, CheckCircle } from 'lucide-react';
import { Dictionary } from '../types';

interface ScanSectionProps {
  scanning: boolean;
  scanProgress: number;
  threats: number;
  handleScan: () => void;
  t: Dictionary;
  isDark: boolean;
}

const ScanSection: React.FC<ScanSectionProps> = ({
  scanning,
  scanProgress,
  threats,
  handleScan,
  t,
  isDark,
}) => {
  return (
    <div className={`relative overflow-hidden ${isDark ? 'bg-gradient-to-br from-blue-900/60 to-purple-900/60 border-blue-800/50' : 'bg-white border-blue-100'} border rounded-3xl p-8 mb-6 shadow-2xl`}>
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
      <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>

      <div className="relative z-10 text-center">
        {/* Status Icon */}
        <div className="mb-6 relative inline-block">
            {scanning && (
                <div className="absolute inset-0 bg-blue-500/30 rounded-full animate-ping"></div>
            )}
            <Shield className={`w-20 h-20 mx-auto transition-colors duration-500 ${
                scanning ? 'text-blue-400 animate-pulse' : 
                threats > 0 ? 'text-red-500' : 'text-green-500'
            }`} />
        </div>

        <h2 className={`text-3xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
          {scanning ? t.scanning : t.virusScanner}
        </h2>

        {/* Status Badge */}
        {!scanning && (
          <div className="mb-8">
             {threats > 0 ? (
              <div className={`inline-flex items-center gap-2 px-6 py-2 rounded-full bg-red-500/10 text-red-500 border border-red-500/20`}>
                <AlertTriangle className="w-5 h-5" />
                <span className="font-bold">{threats} {t.threatsFound}</span>
              </div>
            ) : (
              <div className={`inline-flex items-center gap-2 px-6 py-2 rounded-full bg-green-500/10 text-green-500 border border-green-500/20`}>
                <CheckCircle className="w-5 h-5" />
                <span className="font-bold">{t.protected}</span>
              </div>
            )}
          </div>
        )}

        {/* Progress Bar */}
        {scanning && (
          <div className="max-w-md mx-auto mb-8">
            <div className={`h-3 rounded-full overflow-hidden ${isDark ? 'bg-gray-800' : 'bg-gray-100'}`}>
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300 ease-out"
                style={{ width: `${scanProgress}%` }}
              />
            </div>
            <p className={`text-center mt-3 text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              {t.scanning_device} <span className="text-blue-500">{scanProgress}%</span>
            </p>
          </div>
        )}

        {/* Action Button */}
        <button
          onClick={handleScan}
          disabled={scanning}
          className={`
            group relative w-full max-w-sm mx-auto py-4 rounded-xl font-bold text-lg shadow-lg
            transform transition-all duration-200
            ${scanning
              ? 'bg-gray-500/10 text-gray-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white hover:-translate-y-1 hover:shadow-blue-500/30'
            }
          `}
        >
          {scanning ? (
            <span className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"/>
                {t.scanning}
            </span>
          ) : (
              t.scanNow
          )}
        </button>
      </div>
    </div>
  );
};

export default ScanSection;