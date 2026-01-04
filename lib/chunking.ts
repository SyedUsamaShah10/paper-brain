import { RecursiveCharacterTextSplitter } from '@langchain/textsplitters'

export interface DocumentChunk {
  content: string
  metadata: {
    documentId: string
    documentName: string
    chunkIndex: number
    totalChunks?: number
  }
}

export async function chunkDocument(
  text: string,
  documentId: string,
  documentName: string,
  chunkSize: number = 1000,
  chunkOverlap: number = 200
): Promise<DocumentChunk[]> {
  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize,
    chunkOverlap,
  })

  const chunks = await splitter.splitText(text)

  return chunks.map((content, index) => ({
    content,
    metadata: {
      documentId,
      documentName,
      chunkIndex: index,
      totalChunks: chunks.length,
    },
  }))
}