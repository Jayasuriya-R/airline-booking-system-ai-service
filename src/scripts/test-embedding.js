

const {
    generateEmbedding
} = require('../services/embedding-service');

async function test() {
    try {
        const text = 'Our airline allows cancellation within 24 hours.';

        const vector = await generateEmbedding(
            text,
            'RETRIEVAL_DOCUMENT'
        );

        console.log('Embedding generated successfully');

        console.log('Vector dimensions:', vector.length);

        console.log('First five values:', vector.slice(0, 5));

    } catch (error) {
        console.error(error);
    }
}

test();