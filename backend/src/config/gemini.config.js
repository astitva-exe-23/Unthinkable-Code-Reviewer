const { GoogleGenAI } = require('@google/genai');

const initializeGemini = () => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY is not defined in environment variables');
  }
  
  return new GoogleGenAI(process.env.GEMINI_API_KEY);
};

module.exports = { initializeGemini };
