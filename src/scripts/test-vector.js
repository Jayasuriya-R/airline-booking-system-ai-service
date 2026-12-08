

const {
    generateEmbedding
} = require('../services/embedding-service');

const {
    insertVector
} = require('../services/vector-service');

async function test() {
    try {
        const text =
            'Our airline allows cancellation within 24 hours of booking.';

        const vector = await generateEmbedding(
            text,
            'RETRIEVAL_DOCUMENT'
        );

        const pointId = await insertVector(
            text,
            vector,
            {
                documentId: 'DOC-101',
                userId: 'USER-101',
                pageNumber: 1
            }
        );

        console.log('Vector stored successfully');
        console.log('Point ID:', pointId);

    } catch (error) {
        console.error('Test failed:', error);
    }
}

test();