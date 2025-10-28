
export interface Fabric {
  base64: string;
  mimeType: string;
  previewUrl: string;
}

export interface GeneratedImage {
  id: string;
  url: string;
}

export interface CulturalItem {
  name: string;
  region: string;
  description: string;
  imageUrl: string;
}
