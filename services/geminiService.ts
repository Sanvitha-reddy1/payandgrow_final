import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // This is a fallback for development. In a real environment, the key should be set.
  console.warn("API_KEY environment variable not set. Using a placeholder. AI features will not work.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const getSavingsInsight = async (targetAmount: number, currentSavings: number, lastSavedAmount: number): Promise<string> => {
  if (!API_KEY) {
    // Mock response if API key is not available
    const progress = (currentSavings / targetAmount) * 100;
    if (progress > 80) return `You're so close! Just ₹${targetAmount - currentSavings} left to reach your ₹${targetAmount} goal!`;
    if (progress > 50) return `Great work! You're more than halfway to your ₹${targetAmount} target!`;
    return `Keep it up! Every little bit helps you reach your ₹${targetAmount} goal.`;
  }
  
  const prompt = `
    You are a friendly and motivational financial assistant for a savings app called PayAndGrow.
    A user has a savings target of ${targetAmount}.
    They have currently saved ${currentSavings}.
    Their last transaction automatically saved them ${lastSavedAmount}.
    Generate a short, encouraging, and personalized message for them (max 25 words).
    - If they are very close to the target, emphasize that.
    - If they are halfway, congratulate them.
    - If they just started, encourage them.
    - Mention the numbers only when relevant, for example, how much is left.
    - Be upbeat and positive.
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    return response.text.trim();
  } catch (error) {
    console.error("Error generating content from Gemini:", error);
    // Provide a generic fallback message
    return "You're doing great, keep saving!";
  }
};