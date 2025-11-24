import React, { useState, useEffect } from 'react';
import { TodayScreen } from './screens/TodayScreen';
import { SavingsScreen } from './screens/SavingsScreen';
import { AnalyticsScreen } from './screens/AnalyticsScreen';
import { BottomNav } from './components/BottomNav';
import { useFinanceStore } from './store';

function App() {
  const [currentTab, setCurrentTab] = useState('today');

  // Hydrate store on mount to ensure persist works correctly with UI
  useEffect(() => {
    useFinanceStore.persist.rehydrate();
  }, []);

  const renderScreen = () => {
    switch(currentTab) {
      case 'today': return <TodayScreen />;
      case 'savings': return <SavingsScreen />;
      case 'analytics': return <AnalyticsScreen />;
      default: return <TodayScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-white font-sans selection:bg-primary/30">
      <main className="max-w-md mx-auto min-h-screen relative shadow-2xl shadow-black">
        {renderScreen()}
        <BottomNav currentTab={currentTab} onTabChange={setCurrentTab} />
      </main>
    </div>
  );
}

export default App;
