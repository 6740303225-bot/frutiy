
import { GoogleGenAI, Type } from "@google/genai";
import { SpecialEventType } from '../types';

if (!process.env.API_KEY) {
  console.warn("API_KEY environment variable not set. Gemini API features will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const model = 'gemini-2.5-flash';

const schema = {
  type: Type.OBJECT,
  properties: {
    title: {
      type: Type.STRING,
      description: 'An exciting, short title for the event (e.g., "Fruit Frenzy!", "Bomb Barrage!").'
    },
    description: {
      type: Type.STRING,
      description: 'A brief, fun description of what the event does.'
    },
    effect: {
      type: Type.STRING,
      description: `The machine-readable effect type. Must be one of: ${Object.values(SpecialEventType).filter(t => t !== SpecialEventType.NONE).join(', ')}.`
    }
  },
  required: ['title', 'description', 'effect'],
};

export const fetchSpecialEvent = async (): Promise<{ title: string; description: string; type: SpecialEventType } | null> => {
  if (!process.env.API_KEY) {
    return null;
  }
  try {
    const response = await ai.models.generateContent({
      model,
      contents: `You are a creative game designer. Generate a fun, random special event for a game where you catch fruit and avoid bombs. The event should last 15-20 seconds. Provide the event as a JSON object matching the required schema.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
      },
    });

    const jsonString = response.text.trim();
    const eventData = JSON.parse(jsonString);

    const effectType = Object.values(SpecialEventType).find(t => t === eventData.effect);
    
    if (effectType && eventData.title && eventData.description) {
        return {
            title: eventData.title,
            description: eventData.description,
            type: effectType
        };
    }

    console.error("Invalid event data received from Gemini:", eventData);
    return null;

  } catch (error) {
    console.error("Error fetching special event from Gemini:", error);
    return null;
  }
};