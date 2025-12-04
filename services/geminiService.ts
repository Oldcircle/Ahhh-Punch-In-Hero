import { GoogleGenAI, Type } from "@google/genai";
import { BossReview, Language } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getBossReview = async (maxVolume: number, duration: number, success: boolean, language: Language): Promise<BossReview> => {
  const model = "gemini-2.5-flash";
  
  const langInstruction = language === 'zh' 
    ? "Generate the response in Simplified Chinese. Use satirical Chinese corporate slang (e.g., 摸鱼, 内卷, 优化, 毕业) if appropriate." 
    : "Generate the response in English.";

  const prompt = `
    You are a sarcastic, demanding, and slightly unhinged corporate boss AI in a dystopian cyberpunk office.
    An employee just attempted to "punch in" to the time clock system by screaming.
    
    Here are the stats of their scream:
    - Max Volume Intensity (0-100): ${Math.round(maxVolume)}
    - Duration of scream: ${duration.toFixed(2)} seconds
    - Did they successfully punch in? ${success ? "YES" : "NO (The machine jammed)"}

    Based on this, generate a short performance review.
    If they failed, be mean. If they succeeded but the volume was low, call them weak. If they were loud, commend their "passion" but worry about the office windows.
    
    ${langInstruction}
    
    Return the response in JSON format.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            rating: { type: Type.STRING, description: "A short rating like 'Mediocre', 'Passionate', 'Ear-Bleeding'" },
            comment: { type: Type.STRING, description: "A one or two sentence sarcastic comment from the boss." },
            bonus: { type: Type.NUMBER, description: "A fake monetary bonus (or deduction) based on performance." }
          },
          required: ["rating", "comment", "bonus"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as BossReview;
    }
    
    throw new Error("No text returned");
  } catch (error) {
    console.error("Gemini API Error:", error);
    const errorMsg = language === 'zh' ? "老板系统崩溃中..." : "The boss is currently rebooting...";
    const errorComment = language === 'zh' ? "你走运了，暂时没有被优化。" : "You are lucky... for now.";
    
    return {
      rating: "System Error",
      comment: errorComment,
      bonus: 0
    };
  }
};