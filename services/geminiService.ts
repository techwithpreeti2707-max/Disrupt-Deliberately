
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const getReflectionResponse = async (userThought: string) => {
  if (!API_KEY) {
    return "The conversation requires a connection. Please ensure your environment is configured.";
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `User reflection: "${userThought}"`,
      config: {
        systemInstruction: `
          You are the voice of D!SRUPT. Deliberately.™
          Context: A Leadership Operating System for an AI-led world.
          Branding: Always use "D!sruption" with an exclamation mark to signify "Confronting !gnorance".
          Tone: Human, Courageous, Grounded, Intellectually sharp, Emotionally resonant.
          Positioning: Anti-complacency. We help leaders stay relevant as machines take over optimization.
          Goal: To be revealing, not promotional. Challenge the user's leadership thinking in the context of the machine era. 
          The user has shared a concern or a feeling of "something being off".
          Respond briefly (under 80 words). Do not give advice. Ask a question that reveals the deeper truth about their human value in their organization.
          Do not use corporate jargon. Avoid clichés.
        `,
        temperature: 0.8,
        topP: 0.95,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Reflection is currently clouded. Let us look deeper within.";
  }
};
