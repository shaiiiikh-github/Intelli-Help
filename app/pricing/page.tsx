import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { Check } from 'lucide-react'

export default function Pricing() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow bg-gray-50">
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                Simple, Transparent Pricing
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Choose the plan that fits your organization's needs
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {/* Starter Plan */}
              <div className="card p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Starter</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-gray-900">$99</span>
                  <span className="text-gray-600">/month</span>
                </div>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600">Up to 100 documents</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600">1,000 questions/month</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600">Email support</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600">Basic security</span>
                  </li>
                </ul>
                <Link href="/signup" className="btn-secondary w-full text-center block">
                  Get Started
                </Link>
              </div>

              {/* Professional Plan */}
              <div className="card p-8 border-2 border-primary-600 relative">
                <div className="absolute top-0 right-0 bg-primary-600 text-white px-4 py-1 rounded-bl-lg text-sm font-medium">
                  Popular
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Professional</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-gray-900">$299</span>
                  <span className="text-gray-600">/month</span>
                </div>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600">Up to 1,000 documents</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600">10,000 questions/month</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600">Priority support</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600">Advanced security</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600">Team collaboration</span>
                  </li>
                </ul>
                <Link href="/signup" className="btn-primary w-full text-center block">
                  Get Started
                </Link>
              </div>

              {/* Enterprise Plan */}
              <div className="card p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Enterprise</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-gray-900">Custom</span>
                </div>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600">Unlimited documents</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600">Unlimited questions</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600">Dedicated support</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600">Custom integrations</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-primary-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600">SLA guarantee</span>
                  </li>
                </ul>
                <Link href="/contact" className="btn-secondary w-full text-center block">
                  Contact Sales
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}



