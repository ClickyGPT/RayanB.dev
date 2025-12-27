import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateAiBio = async (keywords: string, tone: string = 'professional'): Promise<string> => {
  if (!apiKey) {
    console.warn("API Key is missing. Returning mock response.");
    return "AI Bio Generation requires a valid API Key. This is a placeholder bio.";
  }

  try {
    const prompt = `
      You are an expert copywriter for developer personal brands.
      Write a short, punchy, and engaging bio (max 150 characters) for a developer's link-in-bio page.
      
      Keywords/Skills: ${keywords}
      Tone: ${tone}
      
      Output ONLY the bio text. Do not include quotes or labels.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        maxOutputTokens: 60,
        temperature: 0.7,
      }
    });

    return response.text?.trim() || "Full stack developer passionate about clean code.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error generating bio. Please try again.";
  }
};