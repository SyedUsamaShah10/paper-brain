"use client"

import type React from "react"

import { useState, useCallback, useRef } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { CloudUpload, X, FileText, FileType, File, Table, CheckCircle2, Loader2, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"

type FileStatus = "uploading" | "processing" | "ready" | "error"

interface UploadFile {
  id: string
  file: File
  progress: number
  status: FileStatus
  chunks?: number
  error?: string
}

interface DocumentUploadModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onUploadComplete?: (files: UploadFile[]) => void
}

const FILE_ICONS = {
  pdf: { icon: FileText, color: "text-red-500" },
  docx: { icon: FileType, color: "text-blue-500" },
  doc: { icon: FileType, color: "text-blue-500" },
  txt: { icon: File, color: "text-gray-500" },
  csv: { icon: Table, color: "text-green-500" },
} as const

const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB
const ACCEPTED_TYPES = [".pdf", ".docx", ".doc", ".txt", ".csv"]

export function FileUploader({ open, onOpenChange, onUploadComplete }: DocumentUploadModalProps) {
  const [files, setFiles] = useState<UploadFile[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const getFileIcon = (filename: string) => {
    const ext = filename.split(".").pop()?.toLowerCase() || ""
    return FILE_ICONS[ext as keyof typeof FILE_ICONS] || FILE_ICONS.txt
  }

const validateFile = (file: File): string | undefined => {
  const ext = "." + (file.name.split(".").pop()?.toLowerCase() || "")
  if (!ACCEPTED_TYPES.includes(ext)) {
    return `File type not supported. Please upload ${ACCEPTED_TYPES.join(", ")} files.`
  }
  if (file.size > MAX_FILE_SIZE) {
    return "File size exceeds 10MB limit."
  }
  return undefined
}

const handleFiles = useCallback(async (newFiles: FileList | null) => {
  if (!newFiles) return

  const validFiles: UploadFile[] = []
  Array.from(newFiles).forEach((file) => {
    const error = validateFile(file)
    validFiles.push({
      id: Math.random().toString(36).substring(7),
      file,
      progress: 0,
      status: error ? "error" : "uploading",
      error,
    })
  })

  setFiles((prev) => [...prev, ...validFiles])

  // Upload each valid file
  for (const uploadFile of validFiles) {
    if (uploadFile.status === "error") continue

    try {
      const formData = new FormData()
      formData.append('file', uploadFile.file)

      // Use XMLHttpRequest for progress tracking
      const xhr = new XMLHttpRequest()
      
      xhr.upload.addEventListener('progress', (e) => {
        if (e.lengthComputable) {
          const progress = Math.round((e.loaded / e.total) * 100)
          setFiles((prev) =>
            prev.map((f) =>
              f.id === uploadFile.id ? { ...f, progress } : f
            )
          )
        }
      })

      await new Promise<void>((resolve, reject) => {
        xhr.onload = () => {
          if (xhr.status >= 200 && xhr.status < 300) {
            const data = JSON.parse(xhr.responseText)
            setFiles((prev) =>
              prev.map((f) =>
                f.id === uploadFile.id
                  ? { ...f, progress: 100, status: "ready", chunks: data.chunksProcessed }
                  : f
              )
            )
            resolve()
          } else {
            reject(new Error('Upload failed'))
          }
        }
        xhr.onerror = () => reject(new Error('Upload failed'))
        
        xhr.open('POST', '/api/upload')
        xhr.send(formData)
      })

    } catch (error) {
      setFiles((prev) =>
        prev.map((f) =>
          f.id === uploadFile.id
            ? { ...f, status: "error", error: (error as Error).message }
            : f
        )
      )
    }
  }
}, [])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)
      handleFiles(e.dataTransfer.files)
    },
    [handleFiles],
  )

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id))
  }

const handleUploadAndProcess = async () => {
  setIsProcessing(true)
  
  try {
    const readyFiles = files.filter((f) => f.status === "ready")
    
    for (const uploadFile of readyFiles) {
      // Update status to processing
      setFiles((prev) =>
        prev.map((f) =>
          f.id === uploadFile.id ? { ...f, status: "processing" as FileStatus } : f
        )
      )
      
      // Create FormData and call API
      const formData = new FormData()
      formData.append('file', uploadFile.file)
      
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })
      
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Upload failed')
      }
      
      const data = await response.json()
      console.log('Upload successful:', data)
      
      // Update file with chunks count from response
      setFiles((prev) =>
        prev.map((f) =>
          f.id === uploadFile.id 
            ? { ...f, status: "ready" as FileStatus, chunks: data.chunksProcessed } 
            : f
        )
      )
    }
    
    onUploadComplete?.(readyFiles)
    setFiles([])
    onOpenChange(false)
    
  } catch (error) {
    console.error('Upload error:', error)
    // Mark files as error
    setFiles((prev) =>
      prev.map((f) =>
        f.status === "processing" 
          ? { ...f, status: "error" as FileStatus, error: (error as Error).message } 
          : f
      )
    )
  } finally {
    setIsProcessing(false)
  }
}

  const uploadingFiles = files.filter((f) => f.status === "uploading")
  const readyFiles = files.filter((f) => f.status !== "uploading")
  const hasValidFiles = files.some((f) => f.status === "ready")

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[600px] p-0 gap-0 overflow-hidden">
        <DialogHeader className="p-6 pb-4">
          <div className="flex items-start justify-between">
            <div className="space-y-1.5">
              <DialogTitle className="flex items-center gap-2 text-2xl">
                <CloudUpload className="h-6 w-6 text-primary" />
                Upload Documents
              </DialogTitle>
              <p className="text-sm text-muted-foreground">Support PDF, DOCX, TXT, CSV files up to 10MB</p>
            </div>
          </div>
        </DialogHeader>

        <div className="px-6 pb-6 space-y-4">
          {/* Drop Zone */}
          {files.length === 0 && (
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={cn(
                "relative border-2 border-dashed rounded-xl h-[200px] flex flex-col items-center justify-center gap-3 transition-all duration-200",
                isDragging
                  ? "border-primary bg-primary/5 scale-[1.02]"
                  : "border-muted-foreground/25 hover:border-muted-foreground/50",
              )}
            >
              <CloudUpload
                className={cn(
                  "h-12 w-12 transition-all duration-200",
                  isDragging ? "text-primary scale-110 animate-bounce" : "text-muted-foreground",
                )}
              />
              <div className="text-center">
                <p className="text-sm font-medium">{isDragging ? "Drop files here" : "Drag & drop files here"}</p>
                <p className="text-xs text-muted-foreground mt-1">or</p>
              </div>
              <Button variant="outline" onClick={() => fileInputRef.current?.click()} className="mt-1">
                Browse Files
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept={ACCEPTED_TYPES.join(",")}
                onChange={(e) => handleFiles(e.target.files)}
                className="hidden"
              />
            </div>
          )}

          {/* Uploading Files */}
          {uploadingFiles.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-medium">Uploading...</h3>
              <div className="space-y-2">
                {uploadingFiles.map((uploadFile, index) => {
                  const { icon: Icon, color } = getFileIcon(uploadFile.file.name)
                  return (
                    <div
                      key={uploadFile.id}
                      className="flex items-center gap-3 p-3 rounded-lg border bg-card animate-in fade-in slide-in-from-top-2"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <Icon className={cn("h-5 w-5 flex-shrink-0", color)} />
                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-medium truncate">{uploadFile.file.name}</p>
                          <span className="text-xs text-muted-foreground whitespace-nowrap">
                            {(uploadFile.file.size / 1024).toFixed(1)} KB
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Progress value={uploadFile.progress} className="h-1.5" />
                          <span className="text-xs text-muted-foreground whitespace-nowrap">
                            {Math.round(uploadFile.progress)}%
                          </span>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 flex-shrink-0"
                        onClick={() => removeFile(uploadFile.id)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Ready/Processing Files */}
          {readyFiles.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium">{uploadingFiles.length > 0 ? "Uploaded" : "Files"}</h3>
                {uploadingFiles.length === 0 && (
                  <Button variant="ghost" size="sm" onClick={() => fileInputRef.current?.click()}>
                    Add More
                  </Button>
                )}
              </div>
              <div className="space-y-2 max-h-[300px] overflow-y-auto">
                {readyFiles.map((uploadFile, index) => {
                  const { icon: Icon, color } = getFileIcon(uploadFile.file.name)
                  return (
                    <div
                      key={uploadFile.id}
                      className={cn(
                        "flex items-center gap-3 p-3 rounded-lg border transition-colors animate-in fade-in slide-in-from-top-2",
                        uploadFile.status === "error"
                          ? "bg-destructive/5 border-destructive/50"
                          : "bg-card hover:bg-accent",
                      )}
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <Icon className={cn("h-5 w-5 flex-shrink-0", color)} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="text-sm font-medium truncate">{uploadFile.file.name}</p>
                          {uploadFile.status === "processing" && (
                            <Badge variant="secondary" className="text-xs gap-1">
                              <Loader2 className="h-3 w-3 animate-spin" />
                              Processing
                            </Badge>
                          )}
                          {uploadFile.status === "ready" && (
                            <Badge variant="default" className="text-xs gap-1 bg-green-500 hover:bg-green-600">
                              <CheckCircle2 className="h-3 w-3" />
                              Ready
                            </Badge>
                          )}
                          {uploadFile.status === "error" && (
                            <Badge variant="destructive" className="text-xs gap-1">
                              <AlertCircle className="h-3 w-3" />
                              Error
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span>{(uploadFile.file.size / 1024).toFixed(1)} KB</span>
                          {uploadFile.chunks && (
                            <>
                              <span>•</span>
                              <span>{uploadFile.chunks} chunks</span>
                            </>
                          )}
                        </div>
                        {uploadFile.error && <p className="text-xs text-destructive mt-1">{uploadFile.error}</p>}
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 flex-shrink-0"
                        onClick={() => removeFile(uploadFile.id)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        <DialogFooter className="px-6 py-4 border-t bg-muted/30">
          <div className="flex items-center justify-between w-full gap-3">
            <Button
              variant="ghost"
              onClick={() => {
                setFiles([])
                onOpenChange(false)
              }}
              disabled={isProcessing}
            >
              Cancel
            </Button>
            <Button onClick={handleUploadAndProcess} disabled={!hasValidFiles || isProcessing} className="gap-2">
              {isProcessing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  Upload & Process
                  {hasValidFiles && (
                    <Badge variant="secondary" className="ml-1 bg-primary-foreground text-primary">
                      {files.filter((f) => f.status === "ready").length}
                    </Badge>
                  )}
                </>
              )}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
