
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { FabricUploader } from './components/FabricUploader';
import { StyleSelector } from './components/StyleSelector';
import { DesignCanvas } from './components/DesignCanvas';
import { Footer } from './components/Footer';
import { CulturalLibrary } from './components/CulturalLibrary';
import { generateDesigns } from './services/geminiService';
import type { Fabric, GeneratedImage } from './types';
import { SparklesIcon } from './components/icons/SparklesIcon';

const App: React.FC = () => {
  const [fabric, setFabric] = useState<Fabric | null>(null);
  const [clothingType, setClothingType] = useState<string>('Dress');
  const [customPrompt, setCustomPrompt] = useState<string>('');
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isLibraryOpen, setIsLibraryOpen] = useState<boolean>(false);

  const handleFabricUpload = useCallback((uploadedFabric: Fabric | null) => {
    setFabric(uploadedFabric);
    setGeneratedImages([]);
    setError(null);
  }, []);

  const handleGenerate = useCallback(async () => {
    if (!fabric) {
      setError('Please upload a fabric image first.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImages([]);

    try {
      const prompt = `Generate a photorealistic mockup of a ${clothingType} ${customPrompt ? `(${customPrompt})` : ''} made from the provided fabric. The design should be a blend of modern and traditional African style. Show the full outfit on a mannequin with a neutral background.`;
      const images = await generateDesigns(fabric, prompt);
      setGeneratedImages(images.map(url => ({ id: crypto.randomUUID(), url })));
    } catch (e) {
      console.error(e);
      setError(e instanceof Error ? e.message : 'An unknown error occurred while generating designs.');
    } finally {
      setIsLoading(false);
    }
  }, [fabric, clothingType, customPrompt]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200">
      <Header onLibraryToggle={() => setIsLibraryOpen(true)} />
      <main className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Controls Panel */}
          <aside className="lg:col-span-4 xl:col-span-3 space-y-8">
            <FabricUploader onFabricChange={handleFabricUpload} />
            <StyleSelector
              selectedType={clothingType}
              onTypeChange={setClothingType}
              customPrompt={customPrompt}
              onCustomPromptChange={setCustomPrompt}
            />
          </aside>

          {/* Design Canvas */}
          <div className="lg:col-span-8 xl:col-span-9 rounded-lg bg-slate-800/50 border border-slate-700 min-h-[60vh] lg:min-h-0">
            <DesignCanvas
              isLoading={isLoading}
              error={error}
              images={generatedImages}
              hasFabric={!!fabric}
            />
          </div>
        </div>
      </main>
      
      {/* Sticky Generate Button for Mobile */}
      <div className="sticky bottom-0 left-0 right-0 lg:hidden p-4 bg-slate-900/80 backdrop-blur-sm border-t border-slate-700">
        <button
          onClick={handleGenerate}
          disabled={!fabric || isLoading}
          className="w-full flex items-center justify-center gap-2 bg-amber-500 text-slate-900 font-bold py-3 px-6 rounded-lg shadow-lg hover:bg-amber-400 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 disabled:scale-100"
        >
          <SparklesIcon className="w-6 h-6" />
          {isLoading ? 'Generating...' : 'Generate Designs'}
        </button>
      </div>

      {/* Generate Button for Desktop */}
       <div className="hidden lg:block text-center my-8">
           <button
             onClick={handleGenerate}
             disabled={!fabric || isLoading}
             className="inline-flex items-center justify-center gap-3 bg-amber-500 text-slate-900 font-bold py-4 px-10 rounded-full shadow-lg hover:bg-amber-400 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 disabled:scale-100"
           >
             <SparklesIcon className="w-7 h-7" />
             <span className="text-lg">{isLoading ? 'Generating...' : 'Generate Designs'}</span>
           </button>
       </div>


      <Footer />
      {isLibraryOpen && <CulturalLibrary onClose={() => setIsLibraryOpen(false)} />}
    </div>
  );
};

export default App;
