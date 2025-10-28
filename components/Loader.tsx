
import React, { useState, useEffect } from 'react';

const loadingMessages = [
  "Analyzing fabric patterns...",
  "Sketching initial designs...",
  "Blending cultural aesthetics with AI...",
  "Rendering photorealistic mockups...",
  "Adding the final touches...",
];

export const Loader: React.FC = () => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prevIndex) => (prevIndex + 1) % loadingMessages.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center gap-4 text-center">
      <div className="w-16 h-16 border-4 border-t-amber-500 border-slate-600 rounded-full animate-spin"></div>
      <h3 className="text-lg font-semibold text-slate-300">Generating Your Designs...</h3>
      <p className="text-slate-400 transition-opacity duration-500">{loadingMessages[messageIndex]}</p>
    </div>
  );
};
