
import React from 'react';
import { CLOTHING_TYPES } from '../constants';

interface StyleSelectorProps {
  selectedType: string;
  onTypeChange: (type: string) => void;
  customPrompt: string;
  onCustomPromptChange: (prompt: string) => void;
}

export const StyleSelector: React.FC<StyleSelectorProps> = ({
  selectedType,
  onTypeChange,
  customPrompt,
  onCustomPromptChange,
}) => {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-white">2. Choose a Style</h2>
      <div className="flex flex-wrap gap-2">
        {CLOTHING_TYPES.map((type) => (
          <button
            key={type}
            onClick={() => onTypeChange(type)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
              selectedType === type
                ? 'bg-emerald-500 text-white shadow-md'
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
          >
            {type}
          </button>
        ))}
      </div>
      <div>
        <label htmlFor="custom-prompt" className="block text-sm font-medium text-slate-400 mb-2">
          Add specific details (optional)
        </label>
        <input
          type="text"
          id="custom-prompt"
          value={customPrompt}
          onChange={(e) => onCustomPromptChange(e.target.value)}
          placeholder="e.g., 'with puffy sleeves', 'floor-length'"
          className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition"
        />
      </div>
    </div>
  );
};
