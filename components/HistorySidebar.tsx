import React from 'react';
import { GeneratedImage } from '../types';

interface HistorySidebarProps {
  history: GeneratedImage[];
  onSelect: (image: GeneratedImage) => void;
}

export const HistorySidebar: React.FC<HistorySidebarProps> = ({ history, onSelect }) => {
  if (history.length === 0) return null;

  return (
    <div className="w-full lg:w-80 flex-shrink-0 bg-white border-l border-slate-200 h-full overflow-y-auto hidden lg:block">
      <div className="p-4 border-b border-slate-100">
        <h3 className="font-semibold text-slate-800">History</h3>
      </div>
      <div className="p-4 space-y-4">
        {history.map((item, index) => (
          <button
            key={index}
            onClick={() => onSelect(item)}
            className="w-full group block text-left bg-slate-50 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 rounded-lg overflow-hidden transition-all"
          >
            <div className="aspect-video w-full overflow-hidden bg-slate-200 relative">
               <img src={item.url} alt="History thumbnail" className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="p-3">
              <p className="text-xs text-slate-500 mb-1">{new Date(item.timestamp).toLocaleTimeString()}</p>
              <p className="text-sm text-slate-700 font-medium line-clamp-2">{item.prompt}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};