export default function Footer() {
  return (
    <footer className="bg-pink-600 py-16 px-6 mt-16 relative">
      {/* Dark gray vertical borders */}
      <div className="absolute left-0 top-0 w-px h-full bg-gray-600"></div>
      <div className="absolute right-0 top-0 w-px h-full bg-gray-600"></div>
      
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Come by Section */}
          <div>
            <h3 className="text-3xl font-serif text-white mb-6" style={{fontFamily: 'cursive'}}>Come by</h3>
            <p className="text-white text-lg leading-relaxed">
              Bakers street,<br/>
              london, 3456
            </p>
          </div>

          {/* Center Section: SWEETBOX Logo and Say hello */}
          <div className="text-center">
            {/* SWEETBOX Logo Section */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">SWEETBOX</h2>
              <div className="flex justify-center mb-3">
                <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {/* Cupcake on stand */}
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2C13.1 2 14 2.9 14 4V6H16C17.1 6 18 6.9 18 8V20C18 21.1 17.1 22 16 22H8C6.9 22 6 21.1 6 20V8C6 6.9 6.9 6 8 6H10V4C10 2.9 10.9 2 12 2M12 4V6H12V4M8 8V20H16V8H8M10 10H14V12H10V10M10 14H14V16H10V14Z" />
                  {/* Gift box with ribbon */}
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 8h6l-1 4H10l-1-4z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6h4l1 2H9l1-2z" />
                </svg>
              </div>
              <p className="text-white text-sm leading-tight">
                Joy wrapped and<br/>
                baked with love
              </p>
            </div>
            
            {/* Say hello Section */}
            <h3 className="text-3xl font-serif text-white mb-6" style={{fontFamily: 'cursive'}}>Say hello</h3>
            <div className="flex justify-center space-x-6">
              {/* WhatsApp */}
              <a href="#" className="text-white hover:text-gray-200 transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
                </svg>
              </a>
              
              {/* Instagram */}
              <a href="#" className="text-white hover:text-gray-200 transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              
              {/* LinkedIn */}
              <a href="#" className="text-white hover:text-gray-200 transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              
              {/* X (Twitter) */}
              <a href="#" className="text-white hover:text-gray-200 transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Explore Section */}
          <div className="text-right">
            <h3 className="text-3xl font-serif text-white mb-6" style={{fontFamily: 'cursive'}}>Explore</h3>
            <div className="space-y-3">
              <a href="#" className="block text-white hover:text-gray-200 transition-colors text-lg">Home</a>
              <a href="#" className="block text-white hover:text-gray-200 transition-colors text-lg">About</a>
              <a href="#" className="block text-white hover:text-gray-200 transition-colors text-lg">FAQs</a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="text-center">
          <p className="text-white text-sm">
            © Powered by Ugenix Technology LLP
          </p>
          <div className="mt-2">
            <span className="text-white font-bold text-lg">Ugenix</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
