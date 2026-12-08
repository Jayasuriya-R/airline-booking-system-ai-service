const { QdrantClient } = require('@qdrant/js-client-rest');
const {API_KEY, CLUSTER_ENDPOINT} = require('./server-config');
const qdrant = new QdrantClient({
    url: CLUSTER_ENDPOINT,
    apiKey: API_KEY
});

module.exports = qdrant;