
import React from 'react';
import { AppTab } from '../types';

interface BottomNavProps {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: AppTab.EXPLORE, label: 'Explore', icon: 'home' },
    { id: AppTab.GUIDE, label: 'Guide', icon: 'map' },
    { id: AppTab.SAVED, label: 'Saved', icon: 'favorite' },
    { id: AppTab.PROFILE, label: 'Profile', icon: 'person' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 z-50">
      <div className="max-w-md mx-auto px-6 py-3 flex justify-between items-center pb-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex flex-col items-center gap-1 transition-all ${
              activeTab === tab.id ? 'text-primary scale-110' : 'text-slate-400'
            }`}
          >
            <span className={`material-symbols-outlined text-[26px] ${activeTab === tab.id ? 'fill-1' : ''}`}>
              {tab.icon}
            </span>
            <span className="text-[10px] font-bold uppercase tracking-tight">{tab.label}</span>
          </button>
        ))}
      </div>
      {/* iOS Home Indicator simulation */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full opacity-50"></div>
    </nav>
  );
};

export default BottomNav;
