const { getGeminiClient } = require('../config/gemini-config');

const EMBEDDING_MODEL = 'gemini-embedding-001';

async function generateEmbedding(text, taskType) {
    try {
        if (!text || !text.trim()) {
            throw new Error('Text cannot be empty');
        }

        const ai = await getGeminiClient();

        const response = await ai.models.embedContent({
            model: EMBEDDING_MODEL,
            contents: text,
            config: {
                taskType,
                outputDimensionality: 768
            }
        });

        return response.embeddings[0].values;

    } catch (error) {
        console.error('Embedding error:', error.message);
        throw error;
    }
}

module.exports = {
    generateEmbedding
};