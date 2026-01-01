
import { GoogleGenAI } from "@google/genai";

// Strictly adhering to Google GenAI SDK guidelines for initialization and content generation.
// Always use const ai = new GoogleGenAI({apiKey: process.env.API_KEY});

/**
 * Technical analysis helper using Gemini 3 Flash.
 */
export const analyzeTechnical = async (data: any[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `你是一位專業的股票技術分析師。請針對以下 K 線與均線數據提供分析建議，包含趨勢判斷、支撐壓力位與買賣建議。請使用繁體中文回覆，並以 Markdown 格式呈現。數據摘要：${JSON.stringify(data.slice(-5))}`;
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
  });
  
  return response.text;
};

/**
 * Financial analysis helper using Gemini 3 Flash.
 */
export const analyzeFinancial = async (data: any[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `你是一位專業的財務分析師。請針對以下每月營收、每季 EPS 與毛利率數據提供分析。請指出公司盈利能力的變化趨勢與潛在風險。請使用繁體中文回覆，並以 Markdown 格式呈現。數據摘要：${JSON.stringify(data.slice(-5))}`;
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
  });
  
  return response.text;
};

/**
 * Chip (major players) movement analysis using Gemini 3 Flash.
 */
export const analyzeChips = async (data: any[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `你是一位專業的籌碼分析師。請針對以下三大法人買賣超、融資融券以及散戶持股比例變化提供分析。分析主力資金動向與市場情緒。請使用繁體中文回覆，並以 Markdown 格式呈現。數據摘要：${JSON.stringify(data.slice(-5))}`;
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
  });
  
  return response.text;
};
