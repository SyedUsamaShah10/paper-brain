import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { generateEmbedding } from '@/lib/embeddings'
import { generateChatResponse } from '@/lib/openai'
import { getPineconeIndex } from '@/lib/pinecone'

export async function POST(req: NextRequest) {
  try {
    const cookieStore = await cookies()
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll: () => cookieStore.getAll(),
          setAll: (cookies) => {
            cookies.forEach(({ name, value, options }) => {
              cookieStore.set(name, value, options)
            })
          },
        },
      }
    )

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { message, chatId, documentId } = await req.json()

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 })
    }

    // Create or get chat ID
    let finalChatId = chatId
    
    if (!finalChatId) {
      // Create new chat
      const { data: newChat, error: chatError } = await supabase
        .from('chats')
        .insert({
          user_id: user.id,
          title: message.slice(0, 100), // First 100 chars as title
          document_id: documentId || null,
        })
        .select()
        .single()

      if (chatError || !newChat) {
        console.error('Failed to create chat:', chatError)
        return NextResponse.json({ error: 'Failed to create chat' }, { status: 500 })
      }

      finalChatId = newChat.id
    }

    // Generate embedding for the user's question
    const questionEmbedding = await generateEmbedding(message)

    // Search Pinecone for relevant chunks
    const pineconeIndex = await getPineconeIndex()
    const searchResults = await pineconeIndex.query({
      vector: questionEmbedding,
      topK: 5,
      includeMetadata: true,
      filter: documentId 
        ? { documentId: { $eq: documentId }, userId: { $eq: user.id } }
        : { userId: { $eq: user.id } }
    })

    // Extract context from search results
    const context = searchResults.matches
      .map((match: any) => match.metadata?.text || '')
      .join('\n\n')

    const sources = searchResults.matches
      .map((match: any) => ({
        documentName: match.metadata?.documentName,
        chunkIndex: match.metadata?.chunkIndex,
      }))
      .filter((s: any) => s.documentName)

    // Generate response using GPT with context
    const aiResponse = await generateChatResponse(
      [{ role: 'user', content: message }],
      context
    )

    // Save user message
    const { error: userMessageError } = await supabase
      .from('messages')
      .insert({
        chat_id: finalChatId,
        role: 'user',
        content: message,
      })

    if (userMessageError) {
      console.error('Failed to save user message:', userMessageError)
    }

    // Save assistant message with sources
    const { error: assistantMessageError } = await supabase
      .from('messages')
      .insert({
        chat_id: finalChatId,
        role: 'assistant',
        content: aiResponse,
        sources: sources.length > 0 
          ? sources.map((s: any) => `${s.documentName} (chunk ${s.chunkIndex})`)
          : null,
      })

    if (assistantMessageError) {
      console.error('Failed to save assistant message:', assistantMessageError)
    }

    // Update chat's updated_at timestamp
    await supabase
      .from('chats')
      .update({ updated_at: new Date().toISOString() })
      .eq('id', finalChatId)

    return NextResponse.json({
      chatId: finalChatId, // Return the chat ID
      response: aiResponse,
      sources,
    })
  } catch (error) {
    console.error('Chat error:', error)
    return NextResponse.json({ 
      error: 'Chat failed',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}