
import { GoogleGenAI, Type } from "@google/genai";
import { RiskAnalysis, RiskLevel, VisionDetection } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeRisk = async (data: {
  weather: string;
  time: string;
  trafficVolume: number;
  locationContext: string;
}): Promise<RiskAnalysis> => {
  const prompt = `Analyze accident risk for the following scenario:
    Weather: ${data.weather}
    Time: ${data.time}
    Traffic Volume: ${data.trafficVolume} (0-100 scale)
    Context: ${data.locationContext}
    
    Provide a detailed risk score (0-100), risk level (LOW, MODERATE, HIGH, CRITICAL), top risk factors, a short explanation, and a safety recommendation.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER },
          level: { type: Type.STRING },
          factors: { type: Type.ARRAY, items: { type: Type.STRING } },
          explanation: { type: Type.STRING },
          recommendation: { type: Type.STRING },
        },
        required: ['score', 'level', 'factors', 'explanation', 'recommendation'],
      },
    },
  });

  const result = JSON.parse(response.text);
  return {
    ...result,
    level: result.level as RiskLevel
  };
};

export const analyzeTrafficImage = async (base64Image: string): Promise<VisionDetection[]> => {
  const imagePart = {
    inlineData: {
      mimeType: 'image/jpeg',
      data: base64Image,
    },
  };

  const prompt = `Analyze this traffic camera image for potential hazards, accidents, or abnormal patterns.
    Identify objects (cars, pedestrians, debris), their confidence level, whether they constitute a hazard, and suggested action.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: { parts: [imagePart, { text: prompt }] },
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            object: { type: Type.STRING },
            confidence: { type: Type.NUMBER },
            isHazard: { type: Type.BOOLEAN },
            actionRequired: { type: Type.STRING },
          },
          required: ['object', 'confidence', 'isHazard', 'actionRequired'],
        },
      },
    },
  });

  return JSON.parse(response.text);
};
