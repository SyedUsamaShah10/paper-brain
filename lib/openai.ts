import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system'
  content: string
}

export async function generateChatResponse(
  messages: ChatMessage[],
  context: string
): Promise<string> {
  const instructions = `You are a helpful AI assistant that answers questions based on the provided document context. 
Always base your answers on the context provided. If the context doesn't contain relevant information, 
politely say that you don't have enough information to answer that question.

Context:
${context}`

  const conversationHistory = messages
    .map(msg => `${msg.role === 'user' ? 'User' : 'Assistant'}: ${msg.content}`)
    .join('\n\n')

  const response = await openai.responses.create({
    model: 'gpt-4.1',
    instructions: instructions,
    input: conversationHistory,
    temperature: 0.7,
    max_output_tokens: 1000,
  })

  // Directly output_text field use karo - ye simplest hai!
  return response.output_text || 'Sorry, I could not generate a response.'
}