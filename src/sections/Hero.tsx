import Link from 'next/link'
import Image from 'next/image'
import { Calendar, ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-emerald-50 via-white to-teal-50 min-h-screen flex items-center overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - Content */}
          <div className="space-y-8 animate-in slide-in-from-left duration-1000">
            <div className="space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-800 bg-clip-text text-transparent">
                  Afyattude!
                </span>
                <br />
                <span className="text-gray-900">
                  Your Path to Better Health
                </span>
              </h1>
              
              <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
                <p>
                  Afyattude empowers you to reclaim vitality through sustainable lifestyle changes. At the heart of this program is the management of hormone insulin to optimize your health and/or reverse any existing metabolic diseases.
                </p>
                <p>
                  Metabolic health is the foundation of overall wellness. By understanding and managing insulin – the master hormone that controls how your body processes energy – you can unlock your body's natural ability to heal, thrive, and maintain optimal health throughout your life.
                </p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/appointment"
                className="group inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-teal-700 transform hover:scale-105 hover:shadow-xl transition-all duration-300 shadow-lg"
              >
                <Calendar className="w-5 h-5 mr-2 group-hover:animate-pulse" />
                Book Appointment
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
              
              <Link
                href="/journey"
                className="group inline-flex items-center justify-center px-8 py-4 border-2 border-emerald-500 text-emerald-600 font-semibold rounded-xl hover:bg-emerald-500 hover:text-white transform hover:scale-105 hover:shadow-xl transition-all duration-300"
              >
                Start your Journey
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="flex items-center space-x-6 pt-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-emerald-600">500+</div>
                <div className="text-sm text-gray-500">Happy Clients</div>
              </div>
              <div className="w-px h-12 bg-gray-200"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-emerald-600">5+</div>
                <div className="text-sm text-gray-500">Years Experience</div>
              </div>
              <div className="w-px h-12 bg-gray-200"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-emerald-600">95%</div>
                <div className="text-sm text-gray-500">Success Rate</div>
              </div>
            </div>
          </div>

          {/* Right side - Image */}
          <div className="relative flex justify-center lg:justify-end animate-in slide-in-from-right duration-1000">
            <div className="relative">
              {/* Main image container with 3D effect */}
              <div className="relative transform hover:scale-105 transition-all duration-500">
                {/* Shadow/backdrop */}
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-3xl transform rotate-3 scale-95 opacity-20 blur-sm"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-300 to-teal-400 rounded-3xl transform rotate-1 scale-98 opacity-30"></div>
                
                {/* Main image */}
                <div className="relative bg-white rounded-3xl p-2 shadow-2xl transform -rotate-1 hover:rotate-0 transition-transform duration-500">
                  <div className="relative w-80 h-96 sm:w-96 sm:h-[30rem] bg-gradient-to-br from-emerald-100 to-teal-100 rounded-2xl overflow-hidden">
                    {/* Placeholder for actual image */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center space-y-4">
                        {/* Health/wellness illustration placeholder */}
                        <div className="w-32 h-32 mx-auto bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center mb-6">
                          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
                            <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center">
                              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                              </svg>
                            </div>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="text-emerald-700 font-semibold">Healthy Living</div>
                          <div className="text-emerald-600 text-sm">Transform Your Life</div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Replace this div with actual image when available */}
                    {/* 
                    <Image
                      src="/hero-image.jpg"
                      alt="Healthy lifestyle transformation"
                      fill
                      className="object-cover"
                      priority
                    />
                    */}
                  </div>
                </div>
              </div>

              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </div>
              
              <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-gradient-to-br from-teal-400 to-emerald-500 rounded-full flex items-center justify-center shadow-lg" style={{ animation: 'bounce 2s infinite 1s' }}>
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}