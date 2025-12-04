import React, { useState, useCallback } from 'react';
import { generateImageFromPrompt } from './services/geminiService';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ImageResult } from './components/ImageResult';
import { HistorySidebar } from './components/HistorySidebar';
import { GeneratedImage } from './types';
import { DEFAULT_PROMPT, EXAMPLE_PROMPTS } from './constants';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>(DEFAULT_PROMPT);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [currentImage, setCurrentImage] = useState<string | null>(null);
  const [history, setHistory] = useState<GeneratedImage[]>([]);

  const handleGenerate = useCallback(async () => {
    if (!prompt.trim()) return;

    setIsLoading(true);
    setError(null);
    setCurrentImage(null);

    try {
      const base64Image = await generateImageFromPrompt(prompt);
      
      setCurrentImage(base64Image);
      
      // Add to history
      const newHistoryItem: GeneratedImage = {
        url: base64Image,
        prompt: prompt,
        timestamp: Date.now()
      };
      
      setHistory(prev => [newHistoryItem, ...prev]);

    } catch (err: any) {
      setError(err.message || "Something went wrong while generating the image.");
    } finally {
      setIsLoading(false);
    }
  }, [prompt]);

  const handleDownload = useCallback(() => {
    if (!currentImage) return;
    
    const link = document.createElement('a');
    link.href = currentImage;
    link.download = `vector-diagram-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [currentImage]);

  const handleExampleClick = (example: string) => {
    setPrompt(example);
    // Optional: auto-scroll to top if needed on mobile
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHistorySelect = (item: GeneratedImage) => {
    setCurrentImage(item.url);
    setPrompt(item.prompt);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 rounded-lg p-1.5">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">VectorNet AI</h1>
          </div>
          <a href="#" className="text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors">Documentation</a>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex flex-1 max-w-7xl mx-auto w-full">
        
        {/* Main Content Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 flex flex-col gap-8">
          
          {/* Input Section */}
          <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <label htmlFor="prompt" className="block text-sm font-semibold text-slate-700">
                  Diagram Description
                </label>
                <span className="text-xs text-slate-400">Powered by Gemini 2.5</span>
              </div>
              
              <div className="relative">
                <textarea
                  id="prompt"
                  rows={4}
                  className="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 text-slate-800 placeholder-slate-400 p-3 text-base leading-relaxed resize-none"
                  placeholder="Describe your diagram in detail..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  disabled={isLoading}
                />
                {prompt !== DEFAULT_PROMPT && (
                    <button 
                        onClick={() => setPrompt(DEFAULT_PROMPT)}
                        className="absolute bottom-3 right-3 text-xs text-indigo-600 hover:text-indigo-800 font-medium bg-indigo-50 px-2 py-1 rounded"
                    >
                        Reset to Default
                    </button>
                )}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                 <div className="text-sm text-slate-500 flex gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
                    {/* Tags or hints could go here */}
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">
                      Vector Style
                    </span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">
                      Minimalist
                    </span>
                 </div>
                 
                 <button
                  onClick={handleGenerate}
                  disabled={isLoading || !prompt.trim()}
                  className={`w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white transition-all shadow-sm ${
                    isLoading || !prompt.trim()
                      ? 'bg-indigo-400 cursor-not-allowed'
                      : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-md active:transform active:scale-95'
                  }`}
                >
                  {isLoading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Generating...
                    </>
                  ) : (
                    <>
                      Generate Diagram
                      <svg className="ml-2 -mr-1 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </div>
          </section>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-md">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              </div>
            </div>
          )}

          {/* Results Area */}
          <section className="flex-1 min-h-[400px] flex flex-col">
            {isLoading ? (
              <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 flex items-center justify-center">
                <LoadingSpinner />
              </div>
            ) : currentImage ? (
              <ImageResult imageSrc={currentImage} onDownload={handleDownload} />
            ) : (
              // Empty State
              <div className="flex-1 bg-white rounded-xl shadow-sm border border-dashed border-slate-300 flex flex-col items-center justify-center p-12 text-center">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-slate-900">No diagram generated yet</h3>
                <p className="mt-1 text-slate-500 max-w-md">
                  Enter a description above or choose an example below to create your first vector-style technical diagram.
                </p>
                
                {/* Example Pills */}
                <div className="mt-8 w-full max-w-2xl">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Try an example</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {EXAMPLE_PROMPTS.map((ex, idx) => (
                            <button 
                                key={idx}
                                onClick={() => handleExampleClick(ex)}
                                className="text-left text-sm p-3 rounded-lg border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50 transition-colors text-slate-600 hover:text-indigo-700"
                            >
                                {ex}
                            </button>
                        ))}
                    </div>
                </div>
              </div>
            )}
          </section>

        </main>

        {/* Sidebar (Desktop) */}
        <HistorySidebar history={history} onSelect={handleHistorySelect} />
        
      </div>
    </div>
  );
};

export default App;