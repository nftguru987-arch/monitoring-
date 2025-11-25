import { GoogleGenAI } from "@google/genai";
import { SystemStats } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getSecurityAdvice = async (
  query: string, 
  stats?: SystemStats
): Promise<string> => {
  try {
    const model = "gemini-2.5-flash";
    
    let prompt = query;
    if (stats) {
      prompt = `
        System Status Context:
        - Battery: ${stats.batteryLevel}%
        - CPU Temperature: ${stats.cpuTemp}°C
        - RAM Usage: ${stats.ramUsage}%
        - Junk Files: ${(stats.junkSize / 1000).toFixed(1)}GB
        - Threats Detected: ${stats.threats}

        User Query: ${query}
        
        You are a helpful Security Utility AI assistant. Analyze the system stats above if relevant. 
        Provide a concise, helpful response (under 100 words) advising the user on what to do.
        If the CPU is hot (>60C), warn them. If RAM is high (>80%), suggest closing apps.
      `;
    }

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "Unable to generate advice at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm currently offline or unable to reach the security database. Please try again later.";
  }
};