import { GoogleGenAI, Type, Schema } from "@google/genai";
import { ProjectAnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const analysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    projectName: { type: Type.STRING, description: "Nombre del proyecto inferido" },
    summary: { type: Type.STRING, description: "Resumen ejecutivo de la reunión y el proyecto" },
    budget: {
      type: Type.OBJECT,
      properties: {
        currency: { type: Type.STRING, description: "Moneda (ej. USD, EUR, MXN)" },
        totalProjectCost: { type: Type.NUMBER, description: "Costo total calculado" },
        items: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              description: { type: Type.STRING },
              category: { type: Type.STRING, description: "Categoría (ej. Desarrollo, Diseño, Gestión)" },
              estimatedHours: { type: Type.NUMBER },
              ratePerHour: { type: Type.NUMBER },
              totalCost: { type: Type.NUMBER }
            },
            required: ["description", "category", "estimatedHours", "ratePerHour", "totalCost"]
          }
        }
      },
      required: ["currency", "items", "totalProjectCost"]
    },
    milestones: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          estimatedDate: { type: Type.STRING, description: "Fecha estimada o relativa (ej. 'Semana 4')" },
          deliverables: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["title", "description", "estimatedDate", "deliverables"]
      }
    },
    userStories: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          role: { type: Type.STRING, description: "Como [rol]" },
          feature: { type: Type.STRING, description: "Quiero [funcionalidad]" },
          benefit: { type: Type.STRING, description: "Para [beneficio]" },
          priority: { type: Type.STRING, enum: ["High", "Medium", "Low"] },
          acceptanceCriteria: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["title", "role", "feature", "benefit", "priority", "acceptanceCriteria"]
      }
    }
  },
  required: ["projectName", "summary", "budget", "milestones", "userStories"]
};

export const analyzeTranscript = async (transcript: string): Promise<ProjectAnalysisResult> => {
  try {
    const model = 'gemini-2.5-flash';
    
    const systemInstruction = `
      Eres un experto Project Manager, Analista de Negocios y Arquitecto de Software Senior.
      Tu objetivo es analizar transcripciones de reuniones con clientes y estructurar la información en documentos profesionales.
      
      Debes extraer:
      1. Un Presupuesto detallado (estimando horas y costos basados en estándares de industria si no se mencionan explícitamente, pero priorizando lo mencionado).
      2. Hitos (Milestones) clave del proyecto con entregables.
      3. Historias de Usuario (User Stories) detalladas siguiendo el formato estándar (Como... Quiero... Para...) con criterios de aceptación.
      
      El idioma de salida debe ser ESPAÑOL.
      Sé realista con las estimaciones si faltan datos, marcándolos como estimaciones.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: [
        { role: 'user', parts: [{ text: `Analiza la siguiente transcripción de reunión y genera la estructura del proyecto:\n\n${transcript}` }] }
      ],
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        temperature: 0.2, // Low temperature for more deterministic/structured output
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response generated from Gemini.");
    }

    return JSON.parse(text) as ProjectAnalysisResult;
  } catch (error) {
    console.error("Error analyzing transcript:", error);
    throw error;
  }
};