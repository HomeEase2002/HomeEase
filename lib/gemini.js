import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY
});

export async function getRecipeSuggestions(prompt) {
  try {
    const responseStream = await ai.models.generateContentStream({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    let fullText = '';
    for await (const chunk of responseStream) {
      fullText += chunk.text;
    }
    
    return fullText;
  } catch (error) {
    console.error('Error getting recipe suggestions:', error);
    throw error;
  }
}
