
import React from 'react';
import { BookOpenIcon } from './icons/BookOpenIcon';

interface HeaderProps {
  onLibraryToggle: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onLibraryToggle }) => {
  return (
    <header className="bg-slate-900/60 backdrop-blur-sm sticky top-0 z-10 border-b border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              Afrik<span className="text-amber-400">Wears</span>
            </h1>
            <p className="text-xs sm:text-sm text-emerald-400 font-light tracking-wide">
              From Fabric to Fashion — Instantly.
            </p>
          </div>
          <button
            onClick={onLibraryToggle}
            className="flex items-center gap-2 text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg transition-colors duration-200"
            aria-label="Open Cultural Fashion Library"
          >
            <BookOpenIcon className="w-5 h-5" />
            <span className="hidden sm:inline">Fashion Library</span>
          </button>
        </div>
      </div>
    </header>
  );
};
