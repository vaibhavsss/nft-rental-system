import { GoogleGenAI, Type } from "@google/genai";
import { GeminiListingAnalysis } from "../types";

const genAI = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeImageForListing = async (base64Image: string): Promise<GeminiListingAnalysis> => {
  try {
    // Remove header if present (data:image/jpeg;base64,)
    const cleanBase64 = base64Image.split(',')[1] || base64Image;

    const response = await genAI.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: cleanBase64
            }
          },
          {
            text: `Analyze this image for an NFT rental marketplace. 
            Provide a creative title, a compelling description describing the visual style and utility (e.g., gaming asset, digital art), 
            a suggested daily rental price in ETH (between 0.001 and 0.1), and a list of 3-5 relevant tags.`
          }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            suggestedPrice: { type: Type.NUMBER },
            tags: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["title", "description", "suggestedPrice", "tags"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");
    
    return JSON.parse(text) as GeminiListingAnalysis;

  } catch (error) {
    console.error("Error analyzing image with Gemini:", error);
    // Fallback if API fails or key is missing
    return {
      title: "Unknown Artifact",
      description: "A mysterious digital asset waiting to be identified.",
      suggestedPrice: 0.01,
      tags: ["mystery", "digital", "asset"]
    };
  }
};