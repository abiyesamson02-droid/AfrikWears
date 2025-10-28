
import { GoogleGenAI, Modality } from "@google/genai";
import type { Fabric } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Utility function to convert a file to a base64 string
export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
};

export const generateDesigns = async (fabric: Fabric, prompt: string): Promise<string[]> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: fabric.base64,
              mimeType: fabric.mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    const generatedImages: string[] = [];
    if (response.candidates && response.candidates.length > 0) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const base64ImageBytes: string = part.inlineData.data;
          const imageUrl = `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
          generatedImages.push(imageUrl);
        }
      }
    }

    if (generatedImages.length === 0) {
      throw new Error("The AI did not generate any images. Try a different fabric or prompt.");
    }

    return generatedImages;
  } catch (error) {
    console.error("Error generating designs with Gemini:", error);
    // More specific error message
    const errorMessage = error instanceof Error ? error.message : String(error);
    if (errorMessage.includes('429')) {
         throw new Error("Rate limit exceeded. Please wait a moment and try again.");
    }
    if (errorMessage.includes('500')) {
        throw new Error("The AI service is currently unavailable. Please try again later.");
    }
    throw new Error(`Failed to generate designs: ${errorMessage}`);
  }
};
