"use client"

import { useState, useEffect, useRef, Suspense } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  FileText,
  Send,
  Bot,
  User,
  Brain,
  Loader2,
} from "lucide-react"
import { supabase } from "@/lib/supabase"
import { useAuth } from "@/contexts/AuthContext"
import { useRouter, useSearchParams } from "next/navigation"
import { AppLayout } from "@/components/AppLayout"

type Document = {
  id: string
  name: string
  file_size: number
  file_type: string
  status: string
  created_at: string
}

type Message = {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: string
  sources?: string[]
}

type Chat = {
  id: string
  title: string
  created_at: string
  updated_at: string
}

// Separate component that uses useSearchParams
function ChatContent() {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const searchParams = useSearchParams()
  const messagesEndRef = useRef<HTMLDivElement>(null)
  
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [currentDocument, setCurrentDocument] = useState<Document | null>(null)
  const [documents, setDocuments] = useState<Document[]>([])
  const [recentChats, setRecentChats] = useState<Chat[]>([])
  const [currentChatId, setCurrentChatId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Load documents and chats on mount
  useEffect(() => {
    if (user) {
      loadDocuments()
      loadChats()
    }
  }, [user])

  // Load existing chat from URL
  useEffect(() => {
    const chatId = searchParams.get('id')
    const docId = searchParams.get('doc')
    
    if (chatId) {
      loadChat(chatId)
    } else if (docId) {
      loadDocumentAndStartChat(docId)
    } else {
      setLoading(false)
    }
  }, [searchParams])

  const loadDocuments = async () => {
    const { data } = await supabase
      .from('documents')
      .select('*')
      .eq('user_id', user?.id)
      .eq('status', 'processed')
      .order('created_at', { ascending: false })
    
    if (data) setDocuments(data)
  }

  const loadChats = async () => {
    const { data } = await supabase
      .from('chats')
      .select('*')
      .eq('user_id', user?.id)
      .order('updated_at', { ascending: false })
      .limit(10)
    
    if (data) setRecentChats(data)
  }

  const loadChat = async (chatId: string) => {
    try {
      setLoading(true)
      
      // Load chat details
      const { data: chat } = await supabase
        .from('chats')
        .select('*, documents(*)')
        .eq('id', chatId)
        .single()

      if (!chat) {
        setLoading(false)
        return
      }

      setCurrentChatId(chatId)
      if (chat.documents) {
        setCurrentDocument(chat.documents)
      }

      // Load messages
      const { data: messagesData } = await supabase
        .from('messages')
        .select('*')
        .eq('chat_id', chatId)
        .order('created_at', { ascending: true })

      if (messagesData) {
        const formattedMessages = messagesData.map(msg => ({
          id: msg.id,
          role: msg.role as "user" | "assistant",
          content: msg.content,
          timestamp: new Date(msg.created_at).toLocaleTimeString([], { 
            hour: "2-digit", 
            minute: "2-digit" 
          }),
          sources: msg.sources || undefined,
        }))
        setMessages(formattedMessages)
      }
    } catch (error) {
      console.error('Error loading chat:', error)
    } finally {
      setLoading(false)
    }
  }

  const loadDocumentAndStartChat = async (docId: string) => {
    const doc = documents.find(d => d.id === docId)
    if (doc) {
      setCurrentDocument(doc)
    }
    setLoading(false)
  }

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isTyping) return

    const newMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputValue,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    }

    setMessages([...messages, newMessage])
    const userMessage = inputValue
    setInputValue("")
    setIsTyping(true)

    try {
      // Send to API
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage,
          chatId: currentChatId,
          documentId: currentDocument?.id,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to get response')
      }

      // Update chat ID if this was a new chat
      if (data.chatId && !currentChatId) {
        setCurrentChatId(data.chatId)
        router.push(`/chat?id=${data.chatId}`)
        loadChats()
      }

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.response,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        sources: data.sources?.map((s: any) => 
          `${s.documentName} (chunk ${s.chunkIndex})`
        ),
      }

      setMessages((prev) => [...prev, aiMessage])
    } catch (error) {
      console.error('Chat error:', error)
      
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Sorry, I encountered an error processing your message. Please try again.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsTyping(false)
    }
  }

  const handleSelectChat = (chatId: string) => {
    router.push(`/chat?id=${chatId}`)
  }

  const handleSelectDocument = (doc: Document) => {
    setCurrentDocument(doc)
  }

  if (authLoading || loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-primary" />
          <p className="text-muted-foreground">Loading chat...</p>
        </div>
      </div>
    )
  }

  return (
    <AppLayout>
      <div className="flex h-full">
        {/* Chat Sidebar */}
        <aside className="w-80 border-r border-border bg-card flex flex-col">
          {/* Recent Chats */}
          <div className="p-4 border-b border-border">
            <h3 className="text-sm font-semibold mb-3 text-foreground">Recent Chats</h3>
            <ScrollArea className="h-[200px]">
              <div className="space-y-1">
                {recentChats.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    No chats yet
                  </p>
                ) : (
                  recentChats.map((chat) => (
                    <button
                      key={chat.id}
                      onClick={() => handleSelectChat(chat.id)}
                      className={`w-full text-left p-2 rounded-lg transition-colors ${
                        currentChatId === chat.id 
                          ? 'bg-secondary' 
                          : 'hover:bg-secondary/50'
                      }`}
                    >
                      <p className="text-sm font-medium truncate text-foreground">{chat.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(chat.updated_at).toLocaleDateString()}
                      </p>
                    </button>
                  ))
                )}
              </div>
            </ScrollArea>
          </div>

          {/* Documents */}
          <div className="flex-1 p-4 overflow-hidden flex flex-col">
            <h3 className="text-sm font-semibold mb-3 text-foreground">Your Documents</h3>
            <ScrollArea className="flex-1">
              <div className="space-y-1">
                {documents.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    No documents yet
                  </p>
                ) : (
                  documents.map((doc) => (
                    <button
                      key={doc.id}
                      onClick={() => handleSelectDocument(doc)}
                      className={`w-full flex items-center gap-2 p-2 rounded-lg transition-colors ${
                        currentDocument?.id === doc.id 
                          ? 'bg-secondary' 
                          : 'hover:bg-secondary/50'
                      }`}
                    >
                      <FileText className="w-4 h-4 text-primary flex-shrink-0" />
                      <div className="flex-1 min-w-0 text-left">
                        <p className="text-sm font-medium truncate text-foreground">{doc.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {(doc.file_size / 1024).toFixed(1)} KB
                        </p>
                      </div>
                    </button>
                  ))
                )}
              </div>
            </ScrollArea>
          </div>
        </aside>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Chat Header */}
          {currentDocument && (
            <div className="h-14 border-b border-border bg-card px-6 flex items-center">
              <FileText className="w-4 h-4 text-primary mr-2" />
              <span className="font-medium">{currentDocument.name}</span>
            </div>
          )}

          {/* Messages Area */}
          <ScrollArea className="flex-1 p-6">
            {messages.length === 0 ? (
              <div className="h-full flex items-center justify-center">
                <div className="max-w-2xl text-center space-y-6">
                  <div className="flex justify-center">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg">
                      <Brain className="w-8 h-8 text-primary-foreground" />
                    </div>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold mb-2">
                      Chat with your documents
                    </h2>
                    <p className="text-muted-foreground">
                      {currentDocument 
                        ? `Ask questions about "${currentDocument.name}"`
                        : "Select a document or upload a new one to get started"}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="max-w-3xl mx-auto space-y-6">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-4 ${
                      message.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    {message.role === "assistant" && (
                      <Avatar className="w-8 h-8 flex-shrink-0">
                        <AvatarFallback className="bg-primary text-primary-foreground">
                          <Bot className="w-4 h-4" />
                        </AvatarFallback>
                      </Avatar>
                    )}

                    <div className={`flex-1 ${message.role === "user" ? "max-w-[80%]" : "max-w-full"}`}>
                      <Card
                        className={`p-4 ${
                          message.role === "user"
                            ? "bg-primary text-primary-foreground border-primary"
                            : "bg-card"
                        }`}
                      >
                        <p className="text-sm leading-relaxed whitespace-pre-wrap">
                          {message.content}
                        </p>

                        {message.sources && message.sources.length > 0 && (
                          <div className="flex flex-wrap gap-2 mt-3">
                            {message.sources.map((source, index) => (
                              <Badge
                                key={index}
                                variant="secondary"
                                className="text-xs"
                              >
                                {source}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </Card>

                      <p className={`text-xs text-muted-foreground mt-1 ${
                        message.role === "user" ? "text-right" : "text-left"
                      }`}>
                        {message.timestamp}
                      </p>
                    </div>

                    {message.role === "user" && (
                      <Avatar className="w-8 h-8 flex-shrink-0">
                        <AvatarFallback className="bg-primary text-primary-foreground">
                          <User className="w-4 h-4" />
                        </AvatarFallback>
                      </Avatar>
                    )}
                  </div>
                ))}

                {isTyping && (
                  <div className="flex gap-4">
                    <Avatar className="w-8 h-8 flex-shrink-0">
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        <Bot className="w-4 h-4" />
                      </AvatarFallback>
                    </Avatar>
                    <Card className="p-4">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce [animation-delay:-0.3s]" />
                        <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce [animation-delay:-0.15s]" />
                        <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" />
                      </div>
                    </Card>
                  </div>
                )}
                
                <div ref={messagesEndRef} />
              </div>
            )}
          </ScrollArea>

          {/* Input Area */}
          <div className="border-t border-border bg-card p-4">
            <div className="max-w-3xl mx-auto">
              <Card className="p-4 shadow-lg">
                <div className="flex gap-3 items-end">
                  <div className="flex-1">
                    <Input
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault()
                          handleSendMessage()
                        }
                      }}
                      placeholder="Ask anything about your documents..."
                      className="border-0 focus-visible:ring-0 text-base bg-transparent px-0"
                      disabled={isTyping}
                    />
                  </div>

                  <Button
                    onClick={handleSendMessage}
                    disabled={!inputValue.trim() || isTyping}
                    size="icon"
                    className="flex-shrink-0"
                  >
                    {isTyping ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <Send className="w-5 h-5" />
                    )}
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

// Main component with Suspense wrapper
export default function ChatPage() {
  return (
    <Suspense fallback={
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-primary" />
          <p className="text-muted-foreground">Loading chat...</p>
        </div>
      </div>
    }>
      <ChatContent />
    </Suspense>
  )
}