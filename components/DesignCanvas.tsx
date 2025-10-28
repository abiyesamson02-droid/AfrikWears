
import React from 'react';
import type { GeneratedImage } from '../types';
import { Loader } from './Loader';
import { DownloadIcon } from './icons/DownloadIcon';

interface DesignCanvasProps {
  isLoading: boolean;
  error: string | null;
  images: GeneratedImage[];
  hasFabric: boolean;
}

const Placeholder: React.FC = () => (
  <div className="text-center text-slate-500">
    <div className="w-24 h-24 mx-auto rounded-full bg-slate-700/50 flex items-center justify-center mb-4 border-2 border-dashed border-slate-600">
      <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-slate-600"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>
    </div>
    <h3 className="text-lg font-semibold text-slate-400">Your AI Designs Will Appear Here</h3>
    <p className="text-sm">Upload a fabric and choose a style to get started.</p>
  </div>
);

const ErrorDisplay: React.FC<{ message: string }> = ({ message }) => (
  <div className="text-center text-red-400 bg-red-900/20 border border-red-500/30 p-6 rounded-lg">
    <h3 className="text-lg font-semibold">Generation Failed</h3>
    <p className="text-sm">{message}</p>
  </div>
);

export const DesignCanvas: React.FC<DesignCanvasProps> = ({ isLoading, error, images, hasFabric }) => {
  return (
    <div className="p-4 sm:p-6 lg:p-8 h-full flex items-center justify-center">
      {isLoading && <Loader />}
      {error && <ErrorDisplay message={error} />}
      {!isLoading && !error && images.length > 0 && (
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
          {images.map((image) => (
            <div key={image.id} className="relative group overflow-hidden rounded-lg shadow-lg">
              <img src={image.url} alt="Generated AI design" className="w-full h-full object-cover aspect-[3/4]"/>
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <a 
                  href={image.url} 
                  download={`AfrikWears-Design-${image.id}.png`}
                  className="flex items-center gap-2 bg-amber-500 text-slate-900 font-bold py-2 px-4 rounded-lg hover:bg-amber-400 transition-colors"
                >
                  <DownloadIcon className="w-5 h-5" />
                  Download
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
      {!isLoading && !error && images.length === 0 && (
        <Placeholder />
      )}
    </div>
  );
};
