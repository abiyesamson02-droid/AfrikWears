
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 mt-12">
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-sm text-slate-500">
        <p>&copy; {new Date().getFullYear()} AfrikWears. All rights reserved.</p>
        <p className="mt-1">Powered by Generative AI. Designed with passion for African fashion.</p>
      </div>
    </footer>
  );
};
