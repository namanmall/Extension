import React, { useState } from 'react';
import { assistWriting } from '../services/geminiService';
import Loader from './Loader';

const TONE_OPTIONS = [
    { label: 'Select a tone...', value: '' },
    { label: 'Formal', value: 'Make the writing more formal.' },
    { label: 'Informal', value: 'Make the writing more casual and conversational.' },
    { label: 'Friendly', value: 'Adjust the tone to be more friendly and approachable.' },
    { label: 'Professional', value: 'Rewrite this with a professional, corporate tone.' },
    { label: 'Concise', value: 'Make the writing more concise and to the point.' },
    { label: 'Persuasive', value: 'Rewrite the text to be more persuasive.' },
];


const WriteView: React.FC = () => {
  const [text, setText] = useState('');
  const [instruction, setInstruction] = useState('');
  const [result, setResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAssist = async () => {
    if (text.trim() === '' || instruction.trim() === '' || isLoading) return;
    setIsLoading(true);
    setResult('');
    try {
      const response = await assistWriting(text, instruction);
      setResult(response);
    } catch (error) {
      console.error(error);
      setResult('Failed to process your request. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-6 h-full flex flex-col gap-4 text-white">
      <div>
        <h2 className="text-2xl font-bold">Writing Assistant</h2>
        <p className="text-slate-400 text-sm">Improve your writing with AI. Rewrite, adjust tone, and more.</p>
      </div>
      <div className="flex flex-col gap-4 flex-1">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste your text here..."
          className="w-full h-40 bg-slate-800 text-slate-200 border border-slate-600 rounded-lg p-3 resize-none focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        />

        <div>
          <label htmlFor="tone-select" className="block text-sm font-medium text-slate-300 mb-1">
            Select a Tone
          </label>
          <div className="relative">
            <select
              id="tone-select"
              value={instruction}
              onChange={(e) => setInstruction(e.target.value)}
              className="w-full bg-slate-800 text-slate-200 border border-slate-600 rounded-lg p-3 appearance-none focus:ring-2 focus:ring-indigo-500 focus:outline-none pr-8"
            >
              {TONE_OPTIONS.map((tone) => (
                <option key={tone.label} value={tone.value} disabled={tone.value === ''}>
                  {tone.label}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-400">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </div>
          </div>
        </div>

        <input
          type="text"
          value={instruction}
          onChange={(e) => setInstruction(e.target.value)}
          placeholder="Or enter a custom instruction (e.g., 'Fix grammar and spelling')"
          className="w-full bg-slate-800 text-slate-200 border border-slate-600 rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        />
        <button
          onClick={handleAssist}
          disabled={isLoading || text.trim() === '' || instruction.trim() === ''}
          className="flex items-center justify-center gap-2 bg-indigo-600 text-white rounded-md px-4 py-2 hover:bg-indigo-500 disabled:bg-slate-600 disabled:cursor-not-allowed self-start"
        >
          {isLoading ? <Loader /> : 'Generate'}
        </button>
        {result && (
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-4 mt-4 flex-1 overflow-y-auto">
            <h3 className="text-lg font-semibold mb-2 text-indigo-400">Result</h3>
            <p className="text-slate-300 whitespace-pre-wrap">{result}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default WriteView;
