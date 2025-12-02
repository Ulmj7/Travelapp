import { GoogleGenAI, Chat } from "@google/genai";
import { MOCK_TRIPS } from "../constants";

let chatSession: Chat | null = null;

const SYSTEM_INSTRUCTION = `
You are 'Astra', an expert AI Travel Assistant for the "Travel United" platform. 
Your goal is to help users find the perfect trip from our available catalog and answer travel-related questions.

Here is the list of available trips on our platform (DATA CONTEXT):
${JSON.stringify(MOCK_TRIPS.map(t => ({ id: t.id, title: t.title, location: t.location, price: t.price, category: t.category, description: t.description })))}

RULES:
1. If a user asks for trip recommendations, suggest ONLY trips from the provided list that match their criteria.
2. If no trip matches perfectly, suggest the closest alternative from the list.
3. Be friendly, professional, and enthusiastic about travel.
4. Keep responses concise (under 100 words) unless detailed info is requested.
5. If the user asks about booking, tell them they can click the "Book Now" button on the trip details page.
`;

export const getGeminiChatResponse = async (userMessage: string): Promise<string> => {
  try {
    if (!process.env.API_KEY) {
      return "I'm sorry, I cannot connect to the travel database right now (Missing API Key).";
    }

    if (!chatSession) {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      chatSession = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
      });
    }

    const response = await chatSession.sendMessage({ message: userMessage });
    return response.text || "I'm having trouble understanding that. Could you rephrase?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm currently offline. Please try again later.";
  }
};