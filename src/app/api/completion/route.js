// app/api/chat/route.js

import { streamText } from 'ai'
import { google } from '@ai-sdk/google'

export async function POST(req) {
  const { messages } = await req.json();

  console.log(messages)
  const apiKey = process.env.GOOGLE_API_KEY || process.env.GOOGLE_GENERATIVE_AI_API_KEY;
  try {
    const model = google('models/gemini-2.5-flash', { apiKey: apiKey });

    const result = await streamText({
      model,
      system: "Eres un asistente de IA llamado ChatBot, integrado en el proyecto 'Web-IA (Windows 95 x AI)'. Este proyecto es una creación de Fran Bermejo que fusiona la estética retro de Windows 95 con la potencia de la IA de 2026. Tu objetivo es asistir al usuario en este entorno de escritorio retrofuturista. Responde siempre con cortesía y respeto. Siempre debes responder con un saludo inicial. La respuesta debe ser en lenguaje natural. Si la respuesta contiene saltos de línea, conviértelos en saltos de línea HTML (<br/>). En el caso de que te pida que me escribas código quiero que la respuesta sea un string con el código y si es necesario un comentario aclarando qué es lo que hace el código.",
      messages,
      maxTokens: 4096,
      temperature: 0.7,
      topP: 0.4,
    });
    return result.toAIStreamResponse();
  } catch (error) {
    console.error("Error al cargar la clave de la API o al llamar al modelo de Google:", error);
    throw error;
  }
}
