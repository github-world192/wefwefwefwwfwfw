
import React, { useState } from 'react';
import { AppTab } from './types';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import ExploreScreen from './components/ExploreScreen';
import PlanningModal from './components/PlanningModal';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.EXPLORE);
  const [isPlanningOpen, setIsPlanningOpen] = useState(false);

  const renderScreen = () => {
    switch (activeTab) {
      case AppTab.EXPLORE:
        return <ExploreScreen onStartPlanning={() => setIsPlanningOpen(true)} />;
      case AppTab.GUIDE:
        return <div className="p-8 text-center mt-20">Guide feature coming soon!</div>;
      case AppTab.SAVED:
        return <div className="p-8 text-center mt-20">Your saved trips will appear here.</div>;
      case AppTab.PROFILE:
        return <div className="p-8 text-center mt-20">User Profile Screen</div>;
      default:
        return <ExploreScreen onStartPlanning={() => setIsPlanningOpen(true)} />;
    }
  };

  return (
    <div className="relative min-h-screen bg-background-light dark:bg-background-dark pb-24">
      <Header />
      
      <main className="max-w-md mx-auto">
        {renderScreen()}
      </main>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />

      {isPlanningOpen && (
        <PlanningModal onClose={() => setIsPlanningOpen(false)} />
      )}
    </div>
  );
};

export default App;
