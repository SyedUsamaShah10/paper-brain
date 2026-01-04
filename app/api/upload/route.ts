import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import mammoth from 'mammoth'
import { chunkDocument } from '@/lib/chunking'
import { generateEmbeddings } from '@/lib/embeddings'
import { getPineconeIndex } from '@/lib/pinecone'
import { parsePDF } from '@/lib/pdf-parser'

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

    const formData = await req.formData()
    const file = formData.get('file') as File
    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    let text = ''
    const buffer = Buffer.from(await file.arrayBuffer())

    if (file.type === 'application/pdf') {
      text = await parsePDF(buffer)
    } else if (file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
      const result = await mammoth.extractRawText({ buffer })
      text = result.value
    } else if (file.type === 'text/plain' || file.type === 'text/csv') {
      text = buffer.toString('utf-8')
    } else {
      return NextResponse.json({ error: 'Unsupported file type' }, { status: 400 })
    }

    const { data: document, error: dbError } = await supabase
      .from('documents')
      .insert({
        user_id: user.id,
        name: file.name,
        file_path: '',
        file_size: file.size,
        file_type: file.type,
        status: 'processing',
      })
      .select()
      .single()

    if (dbError || !document) {
      console.error('Database error:', dbError)
      return NextResponse.json({ error: 'Failed to save document' }, { status: 500 })
    }

    const chunks = await chunkDocument(text, document.id, file.name)
    const chunkTexts = chunks.map(c => c.content)
    const embeddings = await generateEmbeddings(chunkTexts)

    const pineconeIndex = await getPineconeIndex()
    const vectors = chunks.map((chunk, i) => ({
      id: `${document.id}_chunk_${i}`,
      values: embeddings[i],
      metadata: {
        documentId: chunk.metadata.documentId,
        documentName: chunk.metadata.documentName,
        chunkIndex: chunk.metadata.chunkIndex,
        text: chunk.content,
        userId: user.id,
      },
    }))

    await pineconeIndex.upsert(vectors)

    await supabase
      .from('documents')
      .update({ status: 'processed' })
      .eq('id', document.id)

    return NextResponse.json({
      success: true,
      document,
      chunksProcessed: chunks.length,
    })
  } catch (error) {
    console.error('Upload error:', error)
    return NextResponse.json({ error: 'Processing failed' }, { status: 500 })
  }
}