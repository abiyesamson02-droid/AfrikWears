
import React, { useState, useCallback, useRef } from 'react';
import type { Fabric } from '../types';
import { UploadIcon } from './icons/UploadIcon';
import { XIcon } from './icons/XIcon';

interface FabricUploaderProps {
  onFabricChange: (fabric: Fabric | null) => void;
}

export const FabricUploader: React.FC<FabricUploaderProps> = ({ onFabricChange }) => {
  const [fabricPreview, setFabricPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback(async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 4 * 1024 * 1024) { // 4MB limit for Gemini 1.5
        alert("File size exceeds 4MB. Please choose a smaller file.");
        return;
      }
      try {
        const reader = new FileReader();
        reader.onloadend = () => {
          const base64String = reader.result as string;
          const [meta, base64] = base64String.split(',');
          if (!base64) {
            throw new Error("Invalid file format");
          }
          const fabric: Fabric = {
            base64: base64,
            mimeType: file.type,
            previewUrl: URL.createObjectURL(file),
          };
          setFabricPreview(fabric.previewUrl);
          onFabricChange(fabric);
        };
        reader.readAsDataURL(file);
      } catch (error) {
        console.error("Error processing file:", error);
        onFabricChange(null);
      }
    }
  }, [onFabricChange]);
  
  const handleRemoveFabric = useCallback(() => {
    setFabricPreview(null);
    onFabricChange(null);
    if (fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  }, [onFabricChange]);

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-white">1. Upload Your Fabric</h2>
      <div className="relative border-2 border-dashed border-slate-600 rounded-lg p-6 text-center hover:border-amber-500 transition-colors duration-300">
        <input
          type="file"
          id="fabric-upload"
          ref={fileInputRef}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          accept="image/png, image/jpeg, image/webp"
          onChange={handleFileChange}
        />
        {fabricPreview ? (
          <div className="relative group">
            <img src={fabricPreview} alt="Fabric preview" className="w-full h-48 object-cover rounded-md" />
            <button 
              onClick={handleRemoveFabric}
              className="absolute top-2 right-2 bg-slate-900/70 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
              aria-label="Remove fabric"
            >
              <XIcon className="w-5 h-5" />
            </button>
          </div>
        ) : (
          <label htmlFor="fabric-upload" className="cursor-pointer flex flex-col items-center justify-center space-y-2">
            <div className="bg-slate-700 p-3 rounded-full">
              <UploadIcon className="w-8 h-8 text-slate-400" />
            </div>
            <p className="text-slate-400">
              <span className="font-semibold text-amber-400">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs text-slate-500">PNG, JPG, WEBP (Max 4MB)</p>
          </label>
        )}
      </div>
    </div>
  );
};
