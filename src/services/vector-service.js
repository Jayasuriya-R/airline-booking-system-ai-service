const qdrant = require('../config/qdrant-config');
const {serverConfig} = require('../config');
const COLLECTION_NAME = serverConfig.QDRANT_COLLECTION;
const { randomUUID } = require('crypto');
async function createCollection() {
    try {
        const exists = await qdrant.collectionExists(
            COLLECTION_NAME
        );

        if (exists.exists) {
            console.log('Collection already exists');
            return;
        }

        await qdrant.createCollection(COLLECTION_NAME, {
            vectors: {
                size: 768,
                distance: 'Cosine'
            }
        });

        console.log('Qdrant collection created');

    } catch (error) {
        console.error('Collection creation failed:', error);
        throw error;
    }
}

async function insertVector(text, vector, metadata = {}) {
    try {
        const pointId = randomUUID();

        await qdrant.upsert(COLLECTION_NAME, {
            points: [
                {
                    id: pointId,
                    vector,
                    payload: {
                        text,
                        ...metadata
                    }
                }
            ]
        });

        return pointId;

    } catch (error) {
        console.error('Vector insertion failed:', error);
        throw error;
    }
}

module.exports = {
    createCollection,
    insertVector
};