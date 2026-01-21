
import { GoogleGenAI } from "@google/genai";
import { DNAMon } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateBattleCommentary = async (player: DNAMon, opponent: DNAMon, action: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `
        You are a hype battle commentator for a DNA-based creature arena.
        Creature 1: ${player.name} (DNA: ${player.dna}, Stats: HP:${player.stats.hp} ATK:${player.stats.atk})
        Creature 2: ${opponent.name} (DNA: ${opponent.dna}, Stats: HP:${opponent.stats.hp} ATK:${opponent.stats.atk})
        Action: ${action}
        
        Provide a short (max 15 words) and exciting commentary about this specific clash. 
        Focus on how their unique DNA codes are manifesting.
      `,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The arena trembles with digital energy!";
  }
};
