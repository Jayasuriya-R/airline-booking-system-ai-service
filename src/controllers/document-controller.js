const {
    ingestDocument
} = require('../services/document-injestion-service');

async function uploadDocument(req, res) {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'Please upload a PDF file'
            });
        }

        const result = await ingestDocument(req.file.path);

        return res.status(201).json({
            success: true,
            message: 'Document uploaded and indexed successfully',
            data: {
                originalName: req.file.originalname,
                fileName: req.file.filename,
                size: req.file.size,
                ...result
            }
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: 'Document processing failed'
        });
    }
}

module.exports = { uploadDocument };