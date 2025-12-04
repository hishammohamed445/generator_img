import React from 'react';

interface ImageResultProps {
  imageSrc: string | null;
  onDownload: () => void;
  onClose?: () => void;
}

export const ImageResult: React.FC<ImageResultProps> = ({ imageSrc, onDownload }) => {
  if (!imageSrc) return null;

  return (
    <div className="w-full bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
        <h3 className="font-semibold text-slate-700">Generated Result</h3>
        <button
          onClick={onDownload}
          className="inline-flex items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Download PNG
        </button>
      </div>
      <div className="p-8 flex justify-center items-center bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-slate-50">
        <img
          src={imageSrc}
          alt="Generated Diagram"
          className="max-w-full h-auto max-h-[600px] rounded-lg shadow-lg border border-slate-200"
        />
      </div>
    </div>
  );
};