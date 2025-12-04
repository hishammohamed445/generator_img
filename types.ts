export interface GeneratedImage {
  url: string;
  prompt: string;
  timestamp: number;
}

export interface GenerationError {
  message: string;
  code?: string;
}

export enum ModelType {
  FLASH_IMAGE = 'gemini-2.5-flash-image',
  PRO_IMAGE = 'gemini-3-pro-image-preview' // For high quality if we implement the key selector
}