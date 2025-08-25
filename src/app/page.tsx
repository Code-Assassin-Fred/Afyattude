import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Main content with proper spacing for fixed navbar */}
      <main className="flex-1 flex items-center justify-center pt-20">
        <div className="text-center">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Hello
          </h1>
          <p className="text-gray-600 mt-4 text-lg">
            Welcome to Afyattude
          </p>
        </div>
      </main>
      
      <Footer />
    </div>
  )
}