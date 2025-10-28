
import React from 'react';
import { CULTURAL_LIBRARY_ITEMS } from '../constants';
import { XIcon } from './icons/XIcon';

interface CulturalLibraryProps {
  onClose: () => void;
}

export const CulturalLibrary: React.FC<CulturalLibraryProps> = ({ onClose }) => {
  return (
    <div 
      className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div 
        className="bg-slate-800 rounded-xl w-full max-w-4xl max-h-[90vh] shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between p-4 border-b border-slate-700 flex-shrink-0">
          <h2 className="text-2xl font-bold text-white">Cultural Fashion Library</h2>
          <button 
            onClick={onClose} 
            className="text-slate-400 hover:text-white transition-colors"
            aria-label="Close library"
          >
            <XIcon className="w-6 h-6" />
          </button>
        </header>
        <div className="p-6 overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CULTURAL_LIBRARY_ITEMS.map((item) => (
              <div key={item.name} className="bg-slate-700/50 rounded-lg overflow-hidden group">
                <img src={item.imageUrl} alt={item.name} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"/>
                <div className="p-4">
                  <h3 className="font-semibold text-lg text-amber-400">{item.name}</h3>
                  <p className="text-sm font-medium text-emerald-400 mb-2">{item.region}</p>
                  <p className="text-xs text-slate-400">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
