
import React, { useState, useEffect } from 'react';
import { DailyDevotional } from './components/DailyDevotional';
import { BibleReader } from './components/BibleReader';
import { ReadingPlan } from './components/ReadingPlan';
import { PrayerWall } from './components/PrayerWall';
import { Navigation } from './components/Navigation';
import { Settings } from './components/Settings';
import { BibleQuiz } from './components/BibleQuiz';
import { WelcomeScreen } from './components/WelcomeScreen';
import { AppView } from './types';
import { getNotificationSettings, saveNotificationSettings, sendNotification, requestNotificationPermission } from './services/notificationService';

function App() {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DAILY);
  const [hasEntered, setHasEntered] = useState(false);

  const handleEnterApp = async () => {
    const settings = getNotificationSettings();
    if (!settings.enabled) {
      const granted = await requestNotificationPermission();
      if (granted) {
        saveNotificationSettings({
          enabled: true,
          time: "08:00",
          lastNotifiedDate: settings.lastNotifiedDate
        });
      }
    }
    setHasEntered(true);
  };

  useEffect(() => {
    const checkNotification = () => {
      const settings = getNotificationSettings();
      if (!settings.enabled) return;
      const now = new Date();
      const currentTimeString = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
      const todayString = now.toDateString();
      if (currentTimeString === settings.time && settings.lastNotifiedDate !== todayString) {
        sendNotification("Luz Diária", "Seu momento de paz e reflexão chegou. Toque para ler o devocional de hoje.");
        saveNotificationSettings({ ...settings, lastNotifiedDate: todayString });
      }
    };
    const intervalId = setInterval(checkNotification, 30000);
    checkNotification();
    return () => clearInterval(intervalId);
  }, []);

  const renderContent = () => {
    switch (currentView) {
      case AppView.DAILY: return <DailyDevotional />;
      case AppView.BIBLE: return <BibleReader />;
      case AppView.PLAN: return <ReadingPlan />;
      case AppView.PRAYERS: return <PrayerWall />;
      case AppView.QUIZ: return <BibleQuiz />;
      case AppView.SETTINGS: return <Settings />;
      default: return <DailyDevotional />;
    }
  };

  if (!hasEntered) {
    return <WelcomeScreen onLoginSuccess={handleEnterApp} />;
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50 text-gray-900 font-sans selection:bg-amber-100 overflow-hidden">
      {/* Container flexível para tablet e mobile */}
      <main className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar w-full md:max-w-3xl lg:max-w-4xl mx-auto bg-white md:shadow-2xl relative border-x border-gray-100">
        {renderContent()}
      </main>
      
      <div className="flex-none bg-white z-50 w-full border-t border-gray-100">
        <div className="max-w-md mx-auto">
          <Navigation currentView={currentView} onChangeView={setCurrentView} />
        </div>
      </div>
    </div>
  );
}

export default App;
