import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { FileText, Search, Shield, Zap, Users, Lock } from 'lucide-react'

export default function Features() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <section className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                Powerful Features for Your Organization
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Everything you need to extract insights from your documents
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="card p-8">
                <div className="bg-primary-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <FileText className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Multi-Format Support
                </h3>
                <p className="text-gray-600">
                  Upload PDFs, Word documents, and text files. Our system handles all major document formats.
                </p>
              </div>

              <div className="card p-8">
                <div className="bg-primary-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Search className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Intelligent Search
                </h3>
                <p className="text-gray-600">
                  Natural language queries with context-aware responses. Find exactly what you need, instantly.
                </p>
              </div>

              <div className="card p-8">
                <div className="bg-primary-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Enterprise Security
                </h3>
                <p className="text-gray-600">
                  End-to-end encryption, access controls, and compliance with industry standards.
                </p>
              </div>

              <div className="card p-8">
                <div className="bg-primary-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Lightning Fast
                </h3>
                <p className="text-gray-600">
                  Get answers in seconds, not minutes. Optimized for speed and performance.
                </p>
              </div>

              <div className="card p-8">
                <div className="bg-primary-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Team Collaboration
                </h3>
                <p className="text-gray-600">
                  Share documents and insights with your team. Built for organizational workflows.
                </p>
              </div>

              <div className="card p-8">
                <div className="bg-primary-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Lock className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Data Privacy
                </h3>
                <p className="text-gray-600">
                  Your documents stay private. We never use your data to train models.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}



