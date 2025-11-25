export type Language = 'en' | 'bn';

export interface SystemStats {
  batteryLevel: number;
  cpuTemp: number;
  ramUsage: number;
  junkSize: number;
  threats: number;
  networkSpeed: {
    up: number;
    down: number;
  };
  dataUsed: number;
  dataLimit: number;
  is5G: boolean;
}

export interface Dictionary {
  appName: string;
  home: string;
  scan: string;
  tools: string;
  advisor: string;
  data: string;
  settings: string;
  scanNow: string;
  scanning: string;
  virusScanner: string;
  junkCleaner: string;
  batteryDoctor: string;
  ramBooster: string;
  cpuCooler: string;
  privacyScanner: string;
  appLock: string;
  wifiSecurity: string;
  darkMode: string;
  language: string;
  threatsFound: string;
  junkFiles: string;
  batteryHealth: string;
  cpuTemperature: string;
  ramUsed: string;
  cleanNow: string;
  boostNow: string;
  coolDown: string;
  optimize: string;
  good: string;
  warning: string;
  critical: string;
  protected: string;
  scanning_device: string;
  ai_advisor_title: string;
  ai_advisor_subtitle: string;
  ask_ai_placeholder: string;
  analyze_system: string;
  // Data Monitor
  network_speed: string;
  download: string;
  upload: string;
  data_usage: string;
  monthly_limit: string;
  data_saver: string;
  sim_config: string;
  app_usage: string;
  configure: string;
  restrict_bg: string;
  enable_5g: string;
  sim_5g_mode: string;
}

export const TEXTS: Record<Language, Dictionary> = {
  en: {
    appName: 'Sentinel Security',
    home: 'Home',
    scan: 'Scan',
    tools: 'Tools',
    advisor: 'AI Advisor',
    data: 'Data Monitor',
    settings: 'Settings',
    scanNow: 'Scan Device',
    scanning: 'Scanning...',
    virusScanner: 'AI Virus Scanner',
    junkCleaner: 'Deep Junk Cleaner',
    batteryDoctor: 'Battery Doctor',
    ramBooster: 'RAM Booster',
    cpuCooler: 'CPU Cooler',
    privacyScanner: 'Privacy Scanner',
    appLock: 'App Lock',
    wifiSecurity: 'WiFi Security',
    darkMode: 'Dark Mode',
    language: 'Language',
    threatsFound: 'Threats Found',
    junkFiles: 'Junk Files',
    batteryHealth: 'Battery Health',
    cpuTemperature: 'CPU Temperature',
    ramUsed: 'RAM Used',
    cleanNow: 'Clean Now',
    boostNow: 'Boost Now',
    coolDown: 'Cool Down',
    optimize: 'Optimize',
    good: 'Good',
    warning: 'Warning',
    critical: 'Critical',
    protected: 'Protected',
    scanning_device: 'Scanning device for threats...',
    ai_advisor_title: 'Security Advisor',
    ai_advisor_subtitle: 'Powered by Gemini 2.5',
    ask_ai_placeholder: 'Ask about your device security...',
    analyze_system: 'Analyze System Stats',
    // Data Monitor
    network_speed: 'Network Activity',
    download: 'Download',
    upload: 'Upload',
    data_usage: 'Data Usage',
    monthly_limit: 'Monthly Limit',
    data_saver: 'Data Saver',
    sim_config: 'SIM Configuration',
    app_usage: 'App Data Usage',
    configure: 'Configure',
    restrict_bg: 'Restrict Background',
    enable_5g: 'Enable 5G Mode',
    sim_5g_mode: '5G Connectivity',
  },
  bn: {
    appName: 'সেন্ডিনেল সিকিউরিটি',
    home: 'হোম',
    scan: 'স্ক্যান',
    tools: 'টুলস',
    advisor: 'AI পরামর্শদাতা',
    data: 'ডেটা মনিটর',
    settings: 'সেটিংস',
    scanNow: 'ডিভাইস স্ক্যান করুন',
    scanning: 'স্ক্যান করছে...',
    virusScanner: 'AI ভাইরাস স্ক্যানার',
    junkCleaner: 'ডিপ জাঙ্ক ক্লিনার',
    batteryDoctor: 'ব্যাটারি ডক্টর',
    ramBooster: 'RAM বুস্টার',
    cpuCooler: 'CPU কুলার',
    privacyScanner: 'প্রাইভেসি স্ক্যানার',
    appLock: 'অ্যাপ লক',
    wifiSecurity: 'WiFi নিরাপত্তা',
    darkMode: 'ডার্ক মোড',
    language: 'ভাষা',
    threatsFound: 'হুমকি পাওয়া গেছে',
    junkFiles: 'জাঙ্ক ফাইল',
    batteryHealth: 'ব্যাটারি স্বাস্থ্য',
    cpuTemperature: 'CPU তাপমাত্রা',
    ramUsed: 'RAM ব্যবহৃত',
    cleanNow: 'পরিষ্কার করুন',
    boostNow: 'বুস্ট করুন',
    coolDown: 'ঠান্ডা করুন',
    optimize: 'অপটিমাইজ',
    good: 'ভালো',
    warning: 'সতর্কতা',
    critical: 'গুরুত্বপূর্ণ',
    protected: 'সুরক্ষিত',
    scanning_device: 'ডিভাইসে হুমকি খুঁজছি...',
    ai_advisor_title: 'নিরাপত্তা পরামর্শদাতা',
    ai_advisor_subtitle: 'Gemini 2.5 দ্বারা চালিত',
    ask_ai_placeholder: 'ডিভাইস নিরাপত্তা সম্পর্কে জিজ্ঞাসা করুন...',
    analyze_system: 'সিস্টেম বিশ্লেষণ করুন',
    // Data Monitor
    network_speed: 'নেটওয়ার্ক গতি',
    download: 'ডাউনলোড',
    upload: 'আপলোড',
    data_usage: 'ডেটা ব্যবহার',
    monthly_limit: 'মাসিক সীমা',
    data_saver: 'ডেটা সেভার',
    sim_config: 'সিম কনফিগারেশন',
    app_usage: 'অ্যাপ ডেটা ব্যবহার',
    configure: 'কনফিগার',
    restrict_bg: 'ব্যাকগ্রাউন্ড রেস্ট্রিক্ট',
    enable_5g: '5G মোড চালু করুন',
    sim_5g_mode: '5G সংযোগ',
  }
};