'use client'

import { useState } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import DocumentUpload from '@/components/DocumentUpload'
import ChatInterface from '@/components/ChatInterface'
import { useTranslation } from '@/contexts/TranslationContext'
import { FileText, Upload, MessageSquare, BarChart3, Clock, Zap } from 'lucide-react'

export default function Dashboard() {
  const { t } = useTranslation()
  const [activeTab, setActiveTab] = useState<'upload' | 'chat'>('upload')
  const [uploadedDocuments, setUploadedDocuments] = useState<string[]>([])

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 via-blue-50/20 to-purple-50/20 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 transition-colors duration-300">
      <Navbar />
      
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="mb-8 animate-fade-in-up">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 via-primary-600 to-gray-900 dark:from-gray-100 dark:via-primary-400 dark:to-gray-100 bg-clip-text text-transparent mb-2">
                {t.dashboard.title}
              </h1>
              <p className="text-gray-600 dark:text-gray-400 font-medium">
                {t.dashboard.subtitle}
              </p>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="card p-6 bg-gradient-to-br from-primary-50 to-primary-100/50 dark:from-primary-900/20 dark:to-primary-800/10 border-primary-200 dark:border-primary-800">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-primary-700 dark:text-primary-300 mb-1">{t.dashboard.totalDocuments}</p>
                  <p className="text-3xl font-bold text-primary-900 dark:text-primary-100">{uploadedDocuments.length}</p>
                </div>
                <div className="p-3 bg-primary-200/50 dark:bg-primary-800/30 rounded-xl">
                  <FileText className="h-6 w-6 text-primary-600 dark:text-primary-400" />
                </div>
              </div>
            </div>

            <div className="card p-6 bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-900/20 dark:to-blue-800/10 border-blue-200 dark:border-blue-800">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-700 dark:text-blue-300 mb-1">{t.dashboard.readyToQuery}</p>
                  <p className="text-3xl font-bold text-blue-900 dark:text-blue-100">
                    {uploadedDocuments.length > 0 ? t.dashboard.active : 'No'}
                  </p>
                </div>
                <div className="p-3 bg-blue-200/50 dark:bg-blue-800/30 rounded-xl">
                  <Zap className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
            </div>

            <div className="card p-6 bg-gradient-to-br from-purple-50 to-purple-100/50 dark:from-purple-900/20 dark:to-purple-800/10 border-purple-200 dark:border-purple-800">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-purple-700 dark:text-purple-300 mb-1">{t.dashboard.status}</p>
                  <p className="text-3xl font-bold text-purple-900 dark:text-purple-100">{t.dashboard.active}</p>
                </div>
                <div className="p-3 bg-purple-200/50 dark:bg-purple-800/30 rounded-xl">
                  <BarChart3 className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mb-6 border-b-2 border-gray-200 dark:border-gray-700 animate-fade-in">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveTab('upload')}
              className={`py-4 px-1 border-b-2 font-semibold text-sm flex items-center space-x-2 transition-all duration-300 ${
                activeTab === 'upload'
                  ? 'border-primary-600 dark:border-primary-400 text-primary-600 dark:text-primary-400'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
              }`}
            >
              <Upload className={`h-5 w-5 transition-transform duration-300 ${activeTab === 'upload' ? 'scale-110' : ''}`} />
              <span>{t.dashboard.uploadDocuments}</span>
            </button>
            <button
              onClick={() => setActiveTab('chat')}
              className={`py-4 px-1 border-b-2 font-semibold text-sm flex items-center space-x-2 transition-all duration-300 ${
                activeTab === 'chat'
                  ? 'border-primary-600 dark:border-primary-400 text-primary-600 dark:text-primary-400'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
              }`}
            >
              <MessageSquare className={`h-5 w-5 transition-transform duration-300 ${activeTab === 'chat' ? 'scale-110' : ''}`} />
              <span>{t.dashboard.askQuestions}</span>
            </button>
          </nav>
        </div>

        {/* Tab Content */}
        <div className="card p-6 lg:p-8 shadow-2xl dark:shadow-gray-900/50 animate-scale-in backdrop-blur-sm bg-white/95 dark:bg-gray-800/95 border-2 border-gray-200/60 dark:border-gray-700/60">
          {activeTab === 'upload' ? (
            <DocumentUpload 
              onUploadSuccess={(docName) => {
                setUploadedDocuments([...uploadedDocuments, docName])
                setActiveTab('chat')
              }}
            />
          ) : (
            <ChatInterface documents={uploadedDocuments} />
          )}
        </div>

        {/* Documents List */}
        {uploadedDocuments.length > 0 && (
          <div className="mt-8 card p-6 shadow-xl dark:shadow-gray-900/50 animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-gray-100 dark:to-gray-300 bg-clip-text text-transparent">
                {t.dashboard.yourDocuments}
              </h2>
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                {uploadedDocuments.length} {uploadedDocuments.length === 1 ? t.dashboard.document : t.dashboard.documents}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {uploadedDocuments.map((doc, index) => (
                <div 
                  key={index} 
                  className="group flex items-center space-x-3 p-4 bg-gradient-to-br from-gray-50 to-gray-100/50 dark:from-gray-700/50 dark:to-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-600 transition-all duration-300 hover:shadow-lg hover:scale-[1.02] cursor-pointer"
                >
                  <div className="p-2 bg-primary-100 dark:bg-primary-900/30 rounded-lg group-hover:bg-primary-200 dark:group-hover:bg-primary-800/40 transition-colors">
                    <FileText className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                  </div>
                  <div className="flex-grow min-w-0">
                    <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate">{doc}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Ready for queries</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}

