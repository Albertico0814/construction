import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getGeminiResponse = async (history: { role: string; parts: { text: string }[] }[], newMessage: string): Promise<string> => {
  if (!apiKey) {
    return "La clave de API no está configurada. Por favor contacte al administrador.";
  }

  try {
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: "Eres un asistente virtual experto de una empresa de construcción llamada 'ConstructPro'. Tu objetivo es ayudar a los clientes a identificar qué tipo de servicio necesitan (Plomería, Electricidad, HVAC, Handyman o Landscaping) basándote en sus problemas. Sé breve, profesional, amable y siempre sugiere solicitar una cotización al final.",
      },
      history: history
    });

    const result = await chat.sendMessage({ message: newMessage });
    return result.text || "Lo siento, no pude procesar tu solicitud en este momento.";
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "Hubo un error al conectar con el asistente. Por favor intenta más tarde.";
  }
};