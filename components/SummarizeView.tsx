import React, { useState, useEffect } from 'react';
import { summarize, generateTranscript } from '../services/geminiService';
import Loader from './Loader';

const SummarizeView: React.FC = () => {
  const [content, setContent] = useState('');
  const [result, setResult] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationType, setGenerationType] = useState<'summary' | 'transcript' | null>(null);
  const [isLoadingContent, setIsLoadingContent] = useState(true);
  const [isYoutubeVideo, setIsYoutubeVideo] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    const fetchAndSetContent = () => {
      setIsLoadingContent(true);
      setResult('');
      try {
        const url = window.location.href;
        if (url && url.includes('youtube.com/watch')) {
          setIsYoutubeVideo(true);
        } else {
          setIsYoutubeVideo(false);
        }
        // Extract text from the current page's body
        const pageText = document.body.innerText || '';
        setContent(pageText);
      } catch (error) {
        console.error("Failed to get page content:", error);
        setContent('Could not load content from page. Please paste it manually.');
        setIsYoutubeVideo(false);
      } finally {
        setIsLoadingContent(false);
      }
    };
    
    // Use a short delay to give single-page applications time to render
    const timer = setTimeout(fetchAndSetContent, 500);
    return () => clearTimeout(timer);
  }, []);

  const handleGenerateTranscript = async () => {
    if (content.trim() === '' || isGenerating) return;
    setIsGenerating(true);
    setResult('');
    setGenerationType('transcript');
    try {
      const transcript = await generateTranscript(content);
      setResult(transcript);
    } catch (error) {
      console.error(error);
      setResult('Failed to generate transcript.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSummarize = async () => {
    if (content.trim() === '' || isGenerating) return;
    setIsGenerating(true);
    setResult('');
    setGenerationType('summary');
    try {
      const summaryResult = await summarize(content);
      setResult(summaryResult);
    } catch (error) {
      console.error(error);
      setResult('Failed to generate summary.');
    } finally {
      setIsGenerating(false);
    }
  };
  
  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(result).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }).catch(err => {
      console.error('Failed to copy text: ', err);
    });
  };

  const YoutubeView = () => (
    <div className="p-4 h-full flex flex-col gap-4 text-white bg-slate-900">
      <div className="flex justify-between items-center">
        <h2 className="text-sm font-semibold text-slate-300">YouTube Video Assistant</h2>
        <button className="text-slate-400 hover:text-white" aria-label="Collapse panel">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6"/></svg>
        </button>
      </div>

      <div className="flex flex-col gap-3">
        <button 
          onClick={handleGenerateTranscript} 
          disabled={isGenerating}
          className="flex items-center justify-center gap-2 w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm font-medium text-slate-200 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isGenerating && generationType === 'transcript' ? <Loader/> : <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 6.1H3"/><path d="M21 12.1H3"/><path d="M15.1 18.1H3"/></svg> }
          <span>Generate Transcript</span>
        </button>
        <button 
          onClick={handleSummarize} 
          disabled={isGenerating}
          className="flex items-center justify-center gap-2 w-full px-4 py-2 bg-slate-800 rounded-lg text-sm font-medium text-slate-200 ring-1 ring-purple-500 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isGenerating && generationType === 'summary' ? <Loader/> : <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg> }
          <span>Generate Summary</span>
        </button>
      </div>
      
      <div className="relative mt-2">
        <input
          type="text"
          placeholder="Enter query to chat with this video"
          className="w-full bg-slate-800 border border-slate-700 rounded-full py-2 pl-4 pr-12 text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <button className="absolute right-1 top-1/2 -translate-y-1/2 bg-purple-600 text-white rounded-full p-1.5 hover:bg-purple-500">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </button>
      </div>

      {(result || isGenerating) && (
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-4 mt-2 flex-1 overflow-y-auto" aria-live="polite">
          {isGenerating ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-400 gap-3">
              <p className="text-sm">Generating {generationType}...</p>
              <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                  <div className="bg-indigo-500 h-2 w-full rounded-full animate-pulse"></div>
              </div>
              <p className="text-xs text-slate-500">This may take a moment.</p>
            </div>
          ) : (
            <>
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-semibold text-indigo-400 capitalize">{generationType}</h3>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-md transition-all duration-200 disabled:opacity-50"
                  disabled={isCopied}
                >
                  {isCopied ? (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-slate-300 whitespace-pre-wrap text-sm">{result}</p>
            </>
          )}
        </div>
      )}
    </div>
  );

  const GenericView = () => (
    <div className="p-6 h-full flex flex-col gap-4 text-white">
      <div>
        <h2 className="text-2xl font-bold">Summarize Page</h2>
        <p className="text-slate-400 text-sm">A summary of the current page's content is below.</p>
      </div>
      <div className="flex flex-col gap-4 flex-1 min-h-0">
        <textarea
          value={content}
          placeholder={isLoadingContent ? "Fetching page content..." : "No content found on page."}
          className="w-full flex-1 bg-slate-800 text-slate-200 border border-slate-600 rounded-lg p-3 resize-none focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          readOnly
        />
        <button
          onClick={handleSummarize}
          disabled={isGenerating || isLoadingContent || content.trim() === ''}
          className="flex items-center justify-center gap-2 bg-indigo-600 text-white rounded-md px-4 py-2 hover:bg-indigo-500 disabled:bg-slate-600 disabled:cursor-not-allowed self-start"
        >
          {isGenerating && generationType === 'summary' ? <Loader /> : 'Generate Summary'}
        </button>
        {(result || (isGenerating && generationType === 'summary')) && (
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-4 mt-4 overflow-y-auto" aria-live="polite">
            <h3 className="text-lg font-semibold mb-2 text-indigo-400">Summary</h3>
            {isGenerating ? (
              <div className="flex items-center gap-2 text-slate-400">
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse"></div>
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse delay-75"></div>
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse delay-150"></div>
                <span>Generating...</span>
              </div>
            ) : (
              <p className="text-slate-300 whitespace-pre-wrap">{result}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
  
  if (isLoadingContent) {
    return (
        <div className="flex items-center justify-center h-full text-slate-400 gap-2">
            <Loader />
            <span>Detecting page content...</span>
        </div>
    );
  }

  return isYoutubeVideo ? <YoutubeView /> : <GenericView />;
};

export default SummarizeView;
