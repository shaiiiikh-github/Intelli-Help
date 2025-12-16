'use client'

import { useState, useRef } from 'react'
import { Upload, FileText, X, CheckCircle } from 'lucide-react'
import { useTranslation } from '@/contexts/TranslationContext'

interface DocumentUploadProps {
  onUploadSuccess?: (fileName: string) => void
}

export default function DocumentUpload({ onUploadSuccess }: DocumentUploadProps) {
  const { t } = useTranslation()
  const [isDragging, setIsDragging] = useState(false)
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const files = Array.from(e.dataTransfer.files)
    handleFiles(files)
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files)
      handleFiles(files)
    }
  }

  const handleFiles = async (files: File[]) => {
    const validFiles = files.filter(file => {
      const validTypes = ['application/pdf', 'application/msword', 
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'text/plain']
      return validTypes.includes(file.type) || file.name.endsWith('.pdf') || 
             file.name.endsWith('.doc') || file.name.endsWith('.docx') || 
             file.name.endsWith('.txt')
    })

    if (validFiles.length === 0) {
      alert('Please upload PDF, DOC, DOCX, or TXT files only.')
      return
    }

    setUploadedFiles([...uploadedFiles, ...validFiles])
    setIsUploading(true)

    // Simulate upload process
    for (const file of validFiles) {
      await new Promise(resolve => setTimeout(resolve, 1500))
      if (onUploadSuccess) {
        onUploadSuccess(file.name)
      }
    }

    setIsUploading(false)
  }

  const removeFile = (index: number) => {
    setUploadedFiles(uploadedFiles.filter((_, i) => i !== index))
  }

  return (
    <div className="w-full">
      <div className="mb-6">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-gray-100 dark:to-gray-300 bg-clip-text text-transparent mb-2">
          {t.upload.title}
        </h2>
        <p className="text-gray-600 dark:text-gray-400 font-medium">
          {t.upload.description}
        </p>
      </div>

      {/* Upload Area */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-xl p-12 text-center transition-all duration-300 ${
          isDragging
            ? 'border-primary-600 dark:border-primary-400 bg-gradient-to-br from-primary-50 to-primary-100/50 dark:from-primary-900/20 dark:to-primary-800/10 scale-[1.02] shadow-lg'
            : 'border-gray-300 dark:border-gray-700 hover:border-primary-400 dark:hover:border-primary-600 bg-gradient-to-br from-gray-50 to-gray-100/50 dark:from-gray-800/50 dark:to-gray-700/50 hover:shadow-md'
        }`}
      >
        <div className="relative inline-block mb-4">
          <Upload className={`h-16 w-16 mx-auto transition-all duration-300 ${
            isDragging 
              ? 'text-primary-600 dark:text-primary-400 scale-110 rotate-12' 
              : 'text-gray-400 dark:text-gray-600'
          }`} />
          {isDragging && (
            <div className="absolute inset-0 bg-primary-400/20 dark:bg-primary-500/20 rounded-full blur-xl animate-pulse"></div>
          )}
        </div>
        <p className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
          {t.upload.dragAndDrop}
        </p>
        <p className="text-gray-600 dark:text-gray-400 mb-4">{t.upload.or}</p>
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={isUploading}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {t.upload.browseFiles}
        </button>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".pdf,.doc,.docx,.txt"
          onChange={handleFileSelect}
          className="hidden"
        />
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-4 font-medium">
          {t.upload.supportedFormats}
        </p>
      </div>

      {/* Uploaded Files List */}
      {uploadedFiles.length > 0 && (
        <div className="mt-6 animate-fade-in">
          <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center space-x-2">
            {isUploading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary-600 dark:border-primary-400"></div>
                <span>{t.upload.uploading}</span>
              </>
            ) : (
              <>
                <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                <span>{t.upload.uploadedFiles}</span>
              </>
            )}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {uploadedFiles.map((file, index) => (
              <div
                key={index}
                className="group flex items-center justify-between p-4 bg-gradient-to-br from-gray-50 to-gray-100/50 dark:from-gray-700/50 dark:to-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-600 transition-all duration-300 hover:shadow-lg"
              >
                <div className="flex items-center space-x-3 flex-grow min-w-0">
                  <div className="p-2 bg-primary-100 dark:bg-primary-900/30 rounded-lg group-hover:bg-primary-200 dark:group-hover:bg-primary-800/40 transition-colors">
                    <FileText className="h-5 w-5 text-primary-600 dark:text-primary-400 flex-shrink-0" />
                  </div>
                  <div className="flex-grow min-w-0">
                    <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate">
                      {file.name}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                  {isUploading && index === uploadedFiles.length - 1 ? (
                    <div className="flex-shrink-0">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary-600 dark:border-primary-400"></div>
                    </div>
                  ) : (
                    <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400 flex-shrink-0" />
                  )}
                </div>
                {!isUploading && (
                  <button
                    onClick={() => removeFile(index)}
                    className="ml-4 p-1 text-gray-400 dark:text-gray-500 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all duration-200 flex-shrink-0"
                  >
                    <X className="h-5 w-5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

