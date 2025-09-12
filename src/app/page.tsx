export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="text-center space-y-8 p-8">
        {/* Main Heading */}
        <div className="space-y-4">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent">
            Hello World
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </div>
        
        {/* Welcome Message */}
        <div className="space-y-4">
          <p className="text-xl text-gray-600 max-w-md mx-auto leading-relaxed">
            Welcome to your first Next.js application! This is a simple, modern Hello World page.
          </p>
          <p className="text-lg text-gray-500">
            Built with ❤️ using Next.js & Tailwind CSS
          </p>
        </div>
        
        {/* Interactive Element */}
        <div className="mt-12">
          <div className="inline-block px-8 py-4 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:scale-105">
            <p className="text-gray-700 font-medium">
              🚀 Ready to build amazing things!
            </p>
          </div>
        </div>
        
        {/* Footer */}
        <div className="mt-16 text-sm text-gray-400">
          <p>Powered by Next.js 15 • Styled with Tailwind CSS</p>
        </div>
      </div>
    </main>
  )
}