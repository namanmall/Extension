import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import ChatView from './components/ChatView';
import SummarizeView from './components/SummarizeView';
import WriteView from './components/WriteView';
import FloatingSidebar from './components/FloatingSidebar';
import { View } from './types';
import { MODEL_OPTIONS } from './constants';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.Chat);
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  const renderView = () => {
    switch (currentView) {
      case View.Summarize:
        return <SummarizeView />;
      case View.Write:
        return <WriteView />;
      case View.Chat:
      default:
        return <ChatView />;
    }
  };

  const handleTogglePanel = () => {
    setIsPanelOpen(prev => !prev);
  };
  
  const handleOpenAndSummarize = () => {
    setCurrentView(View.Summarize);
    setIsPanelOpen(true);
  }
  
  const handleOpenAndAsk = () => {
    setCurrentView(View.Chat);
    setIsPanelOpen(true);
  }
  
  const currentModel = MODEL_OPTIONS[0];

  return (
    <div className="font-sans text-white">
      <FloatingSidebar 
        onTogglePanel={handleTogglePanel}
        onSummarize={handleOpenAndSummarize}
        onAsk={handleOpenAndAsk}
        isPanelOpen={isPanelOpen}
      />
      {isPanelOpen && (
        <div 
          className="fixed top-0 right-0 h-full w-[40rem] max-w-[95vw] bg-slate-900 shadow-2xl flex flex-col"
          style={{ zIndex: 2147483646 }}
        >
            <div className="flex h-full w-full">
              <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
              <div className="flex-1 flex flex-col overflow-hidden">
                <header className="flex items-center justify-between p-4 border-b border-slate-700 flex-shrink-0">
                  <h1 className="text-xl font-bold">EaselearnAI Assistant</h1>
                  <div className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-white bg-slate-700 rounded-md">
                    {currentModel.icon}
                    <span>{currentModel.name}</span>
                  </div>
                </header>
                <main className="flex-1 overflow-y-auto">
                  {renderView()}
                </main>
              </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default App;
