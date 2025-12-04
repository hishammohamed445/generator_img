import { GoogleGenAI } from "@google/genai";
import { ModelType } from "../types";

// Initialize the client. 
// Note: For Pro models in a real app, we might need to re-init with a user-selected key.
// But for this demo using Flash Image, the env key is sufficient and standard.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateImageFromPrompt = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: ModelType.FLASH_IMAGE,
      contents: {
        parts: [
          {
            text: prompt,
          },
        ],
      },
      config: {
        // Flash image doesn't support aspect ratio config in the same way as Imagen,
        // but it often adheres to prompt instructions for aspect ratio.
        // We leave config minimal for Flash Image as per documentation guidelines for "nano banana".
      },
    });

    // Iterate through parts to find the image
    const parts = response.candidates?.[0]?.content?.parts;
    
    if (!parts) {
      throw new Error("No content generated.");
    }

    for (const part of parts) {
      if (part.inlineData && part.inlineData.data) {
        const base64EncodeString = part.inlineData.data;
        // Determine mime type, default to png if not present (usually it's image/png or image/jpeg)
        const mimeType = part.inlineData.mimeType || 'image/png';
        return `data:${mimeType};base64,${base64EncodeString}`;
      }
    }

    // If no image part found, check if there is text explaining why (safety block, etc)
    const textPart = parts.find(p => p.text);
    if (textPart && textPart.text) {
        throw new Error(`Model returned text instead of image: ${textPart.text}`);
    }

    throw new Error("No image data found in response.");

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message || "Failed to generate image.");
  }
};