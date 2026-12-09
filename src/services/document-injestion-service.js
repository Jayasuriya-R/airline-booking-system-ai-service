const { PdfService , ChunkService } = require('./index');

const {
    generateEmbedding
} = require('./embedding-service');

const {
    bulkInsertVectors
} = require('./vector-service');

const { randomUUID } = require('crypto');

async function ingestDocument(filePath) {
    // 1. Extract PDF text
    const extractedData = await PdfService.extractPdfText(filePath);

    // 2. Generate chunks
    const chunks = ChunkService.createDocumentChunks(
        extractedData.pages,
        {
            chunkSize: 1000,
            overlap: 200
        }
    );

    // 3. Generate document ID
    const documentId = randomUUID();

    // 4. Generate embeddings
    const chunksWithEmbeddings = [];

    for (const chunk of chunks) {
        const embedding = await generateEmbedding(
            chunk.text,
            'RETRIEVAL_DOCUMENT'
        );

        chunksWithEmbeddings.push({
            ...chunk,
            documentId,
            embedding
        });
    }

    // 5. Store vectors in Qdrant
    const pointIds = await bulkInsertVectors(chunksWithEmbeddings);

    return {
        documentId,
        pageCount: extractedData.pageCount,
        totalChunks: chunks.length,
        storedVectors: pointIds.length
    };
}

module.exports = {
    ingestDocument
};