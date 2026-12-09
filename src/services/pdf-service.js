const fs = require('fs/promises');

async function extractPdfText(filePath) {
  try {
    // Load PDF.js (dynamic import for CommonJS)
    const { getDocument } = await import(
      'pdfjs-dist/legacy/build/pdf.mjs'
    );

    // Read PDF file
    const fileBuffer = await fs.readFile(filePath);

    const pdfData = new Uint8Array(fileBuffer);

    // Load document
    const loadingTask = getDocument({
      data: pdfData,
      useSystemFonts: true
    });

    const pdf = await loadingTask.promise;

    const pages = [];

    // Extract text page by page
    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
      const page = await pdf.getPage(pageNumber);

      const content = await page.getTextContent();

      const pageText = content.items
        .filter(item => typeof item.str === 'string')
        .map(item => item.str)
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim();

      pages.push({
        pageNumber,
        text: pageText
      });

      await page.cleanup();
    }

    return {
      pageCount: pdf.numPages,
      pages,
      fullText: pages.map(page => page.text).join('\n\n')
    };

  } catch (error) {
    console.error('PDF extraction failed:', error.message);
    throw error;
  }
}

module.exports = {
  extractPdfText
};