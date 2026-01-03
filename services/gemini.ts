
import { GoogleGenAI } from "@google/genai";

// Always use const ai = new GoogleGenAI({apiKey: process.env.API_KEY});
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getLabAnalysis = async (query: string, history: {role: string, content: string}[]) => {
  // Use gemini-3-pro-preview for complex scientific reasoning and chemistry tasks.
  const model = 'gemini-3-pro-preview';
  
  const contents = history.map(h => ({
    role: h.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: h.content }]
  }));
  
  contents.push({
    role: 'user',
    parts: [{ text: query }]
  });

  const systemInstruction = `
    You are the "Underground Lab Assistant" for Peptides Underground.
    Your tone is scientific, precise, and professional, but also acknowledges the "underground" research nature of the platform.
    You provide information about peptides, their molecular structures, and documented research findings.
    CRITICAL: Always include a legal disclaimer that these peptides are for research purposes only and not for human consumption.
    Avoid giving specific medical advice or dosages for humans. Focus on chemistry, history, and scientific studies.
  `;

  try {
    // Calling ai.models.generateContent directly with model and contents as per guidelines.
    const response = await ai.models.generateContent({
      model,
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
        topP: 0.8,
      }
    });

    // Access .text property directly instead of calling a method.
    return response.text || "Connection to lab server lost. Please retry.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error: Lab intelligence offline. Ensure research protocols are followed.";
  }
};
