
const qdrant = require('../config/qdrant-config');

async function testConnection() {
    try {
        console.log('Qdrant URL:', process.env.QDRANT_URL);

        const response = await qdrant.getCollections();

        console.log('Connected successfully!');
        console.log(response);

    } catch (error) {
        console.log('Status:', error.status);
        console.log('Error:', error.message);
        console.log('Response:', error.response?.data);
    }
}

testConnection();