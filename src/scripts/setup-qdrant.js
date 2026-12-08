
const qdrant = require('../config/qdrant-config');
const { createCollection } = require('../services/vector-service');

async function setup() {
    try {
        const result = await qdrant.getCollections();

        console.log('Qdrant connected successfully');
        console.log('Existing collections:', result.collections);

        await createCollection();

        console.log('Qdrant setup completed');

    } catch (error) {
        console.error('Setup failed:', error.message);
        process.exitCode = 1;
    }
}

setup();