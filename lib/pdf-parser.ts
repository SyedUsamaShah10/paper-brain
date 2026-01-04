// lib/pdf-parser.ts
import { extractText, getDocumentProxy } from 'unpdf'

export async function parsePDF(buffer: Buffer): Promise<string> {
  try {
    // Convert Buffer to Uint8Array for unpdf
    const uint8Array = new Uint8Array(buffer)
    
    // Get the PDF document proxy
    const pdf = await getDocumentProxy(uint8Array)
    
    // Extract text from all pages
    const { text } = await extractText(pdf, { mergePages: true })
    
    return text
  } catch (error) {
    console.error('PDF parsing error:', error)
    throw new Error('Failed to parse PDF file')
  }
}