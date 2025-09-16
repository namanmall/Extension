import React from 'react';

interface FloatingSidebarProps {
  onTogglePanel: () => void;
  onSummarize: () => void;
  onAsk: () => void;
  isPanelOpen: boolean;
}

const TooltipButton: React.FC<{ label: string; shortcut?: string; children: React.ReactNode; onClick?: () => void; }> = ({ label, shortcut, children, onClick }) => (
  <div className="group relative flex items-center">
    <button
      onClick={onClick}
      className="bg-slate-800/80 backdrop-blur-md text-white p-3 rounded-lg shadow-lg hover:bg-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 border border-slate-700"
      aria-label={label}
    >
      {children}
    </button>
    <div className="absolute left-full ml-4 w-max bg-gray-900 text-white text-xs rounded py-1.5 px-3 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none flex items-center gap-2">
      <span>{label}</span>
      {shortcut && <kbd className="text-xs bg-gray-700 rounded px-1.5 py-0.5 font-sans">⌘ M</kbd>}
    </div>
  </div>
);

const FloatingSidebar: React.FC<FloatingSidebarProps> = ({ onTogglePanel, onSummarize, onAsk, isPanelOpen }) => {
  return (
    <div className="fixed top-1/2 right-4 -translate-y-1/2 flex flex-col gap-3" style={{ zIndex: 2147483647 }}>
      <TooltipButton label="Summarise This Page" onClick={onSummarize}>
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 12a2 2 0 1 0 4 0 2 2 0 0 0-4 0Z"/><path d="M21 12c-1.65-8-16.35-8-18 0"/><path d="M6 12h.01"/><path d="M18 12h.01"/></svg>
      </TooltipButton>

      <TooltipButton label="Ask This Page" onClick={onAsk}>
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
      </TooltipButton>
      
      <div className="w-full h-[1px] bg-slate-700 my-1"></div>

      <TooltipButton label={isPanelOpen ? "Close Assistant" : "Open Assistant"} shortcut="⌘ M" onClick={onTogglePanel}>
        {isPanelOpen ? (
           <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        ) : (
          <div className="w-5 h-5 rounded bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white font-bold text-xs" style={{ fontSize: '10px' }}>
            &gt;._
          </div>
        )}
      </TooltipButton>
      
      <div className="w-full h-[1px] bg-slate-700 my-1"></div>

      <TooltipButton label="Settings">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 0 2l-.15.08a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1 0-2l.15.08a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path><circle cx="12" cy="12" r="3"></circle></svg>
      </TooltipButton>
    </div>
  );
};

export default FloatingSidebar;
