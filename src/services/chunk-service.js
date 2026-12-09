function splitIntoChunks(text, chunkSize = 1000, overlap = 200) {
  if (chunkSize <= 0 || overlap < 0 || overlap >= chunkSize) {
    throw new Error('Invalid chunk size or overlap');
  }

  const chunks = [];
  let start = 0;

  while (start < text.length) {
    let end = Math.min(start + chunkSize, text.length);

    // Try to avoid cutting a sentence or word in half.
    if (end < text.length) {
      const boundary = text.lastIndexOf(' ', end);

      // Use the boundary only if it is reasonably close.
      if (boundary > start + chunkSize * 0.7) {
        end = boundary;
      }
    }

    const chunkText = text.slice(start, end).trim();

    if (chunkText) {
      chunks.push(chunkText);
    }

    if (end >= text.length) {
      break;
    }

    // Move forward, retaining some overlap with the previous chunk.
    start = end - overlap;
  }

  return chunks;
}

function createDocumentChunks(pages, options = {}) {
  const chunkSize = options.chunkSize || 1000;
  const overlap = options.overlap ?? 200;

  const documentChunks = [];
  let chunkIndex = 0;

  for (const page of pages) {
    if (!page.text || !page.text.trim()) {
      continue;
    }

    const pageChunks = splitIntoChunks(
      page.text,
      chunkSize,
      overlap
    );

    for (const text of pageChunks) {
      documentChunks.push({
        chunkIndex,
        pageNumber: page.pageNumber,
        text
      });

      chunkIndex++;
    }
  }

  return documentChunks;
}

module.exports = {
  splitIntoChunks,
  createDocumentChunks
};