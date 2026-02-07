import React, { useState, useEffect } from 'react';
import WelcomeView from './components/WelcomeView';
import TimelineView from './components/TimelineView';
import GiftGridView from './components/GiftGridView';
import { ReasonView } from './components/ReasonView';
import VoiceNoteView from './components/VoiceNoteView';
import FinalMessageView from './components/FinalMessageView';
import { AppView } from './types';
import { reasons } from './data';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.WELCOME);
  const [currentReasonIndex, setCurrentReasonIndex] = useState(0);

  // Scroll to top whenever view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentView, currentReasonIndex]);

  const handleStartJourney = () => {
    setCurrentView(AppView.TIMELINE);
  };

  const handleTimelineBack = () => {
    setCurrentView(AppView.WELCOME);
  };

  const handleOpenGift = () => {
    setCurrentView(AppView.GIFT_GRID);
  };

  const handleGiftGridSelect = (index: number) => {
    setCurrentReasonIndex(index);
    setCurrentView(AppView.REASON_DETAIL);
  };

  const handleGiftGridNext = () => {
    // Go to Voice Note view
    setCurrentView(AppView.VOICE_NOTE);
  };

  const handleReasonNext = () => {
    if (currentReasonIndex < reasons.length - 1) {
      setCurrentReasonIndex(prev => prev + 1);
    } else {
      // Return to grid after last reason
      setCurrentView(AppView.GIFT_GRID);
    }
  };

  const handleReasonBack = () => {
    // Back from detail view goes to grid
    setCurrentView(AppView.GIFT_GRID);
  };

  const handleVoiceNoteBack = () => {
    setCurrentView(AppView.GIFT_GRID);
  };

  const handleNavigate = (view: AppView) => {
    setCurrentView(view);
  };

  const handleReplay = () => {
    // Reset state and go back to Welcome
    setCurrentReasonIndex(0);
    setCurrentView(AppView.WELCOME);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black flex justify-center">
      <div className="w-full max-w-md min-h-screen bg-background-light dark:bg-background-dark shadow-2xl overflow-hidden relative">
        
        {currentView === AppView.WELCOME && (
          <WelcomeView onStart={handleStartJourney} />
        )}

        {currentView === AppView.TIMELINE && (
          <TimelineView 
            onBack={handleTimelineBack} 
            onNext={handleOpenGift} 
          />
        )}

        {currentView === AppView.GIFT_GRID && (
          <GiftGridView 
            reasons={reasons}
            onReasonSelect={handleGiftGridSelect}
            onNext={handleGiftGridNext}
          />
        )}

        {currentView === AppView.REASON_DETAIL && (
          <ReasonView 
            reason={reasons[currentReasonIndex]} 
            currentIndex={currentReasonIndex}
            totalReasons={reasons.length}
            onNext={handleReasonNext}
            onBack={handleReasonBack}
          />
        )}

        {currentView === AppView.VOICE_NOTE && (
          <VoiceNoteView 
            onBack={handleVoiceNoteBack}
            onNavigate={handleNavigate}
          />
        )}

        {currentView === AppView.FINAL_MESSAGE && (
          <FinalMessageView 
            onReplay={handleReplay}
          />
        )}
        
      </div>
    </div>
  );
};

export default App;