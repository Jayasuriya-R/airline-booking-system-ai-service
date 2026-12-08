const {GEMINI_API_KEY} = require('./server-config');
let aiClient;

async function getGeminiClient() {
    if (!aiClient) {
        const { GoogleGenAI } = await import('@google/genai');

        aiClient = new GoogleGenAI({
            apiKey: GEMINI_API_KEY
        });
    }

    return aiClient;
}

module.exports = {
    getGeminiClient
};