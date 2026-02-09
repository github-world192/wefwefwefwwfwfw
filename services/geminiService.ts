
import { GoogleGenAI, Type } from "@google/genai";
import { Itinerary } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export async function generateItinerary(destination: string): Promise<Itinerary> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Plan a detailed 2-day weekend getaway to ${destination}. Provide a structured itinerary.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          destination: { type: Type.STRING },
          days: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                day: { type: Type.NUMBER },
                activities: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      time: { type: Type.STRING },
                      title: { type: Type.STRING },
                      description: { type: Type.STRING },
                    },
                    required: ["time", "title", "description"],
                  }
                }
              },
              required: ["day", "activities"],
            }
          }
        },
        required: ["destination", "days"],
      },
    },
  });

  const jsonStr = response.text?.trim() || "{}";
  return JSON.parse(jsonStr) as Itinerary;
}
