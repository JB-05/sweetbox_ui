import Header from '@/components/Header'
import ProductGrid from '@/components/ProductGrid'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-off-white">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Breadcrumbs */}
        <nav className="mb-8">
          <ol className="flex items-center space-x-2 text-sm text-gray-600">
            <li><a href="#" className="hover:text-sweet-pink transition-colors">Home</a></li>
            <li className="flex items-center">
              <svg className="w-4 h-4 mx-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
              <span className="text-gray-900 font-medium">Cake Hamper</span>
            </li>
          </ol>
        </nav>

        {/* Featured Cake Hamper Section */}
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Product Image */}
            <div className="relative">
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="relative h-96 bg-gradient-to-br from-pink-50 to-blue-50 rounded-xl overflow-hidden">
                  {/* Large white gift box with "h." logo */}
                  <div className="absolute top-8 left-8 w-32 h-24 bg-white rounded-lg shadow-md flex items-center justify-center">
                    <span className="text-2xl font-bold text-gray-600">h.</span>
                  </div>
                  
                  {/* Light blue mug and saucer */}
                  <div className="absolute top-16 right-12 w-16 h-16 bg-blue-200 rounded-full flex items-center justify-center">
                    <div className="w-12 h-12 bg-blue-300 rounded-full"></div>
                  </div>
                  
                  {/* Pink and white striped gift bag */}
                  <div className="absolute bottom-20 left-12 w-20 h-24 bg-gradient-to-b from-pink-200 to-pink-100 rounded-lg flex items-center justify-center">
                    <span className="text-xs font-medium text-pink-600">Rose</span>
                  </div>
                  
                  {/* Small brown TEA box */}
                  <div className="absolute bottom-8 right-8 w-12 h-8 bg-amber-600 rounded flex items-center justify-center">
                    <span className="text-xs font-bold text-white">TEA</span>
                  </div>
                  
                  {/* Strawberries and chocolate pieces */}
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                    <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                    <div className="w-2 h-2 bg-amber-800 rounded"></div>
                    <div className="w-2 h-2 bg-amber-800 rounded"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Product Description */}
            <div className="space-y-6">
              <h1 className="text-5xl font-bold text-gray-900">Cake Hamper</h1>
              <p className="text-lg text-gray-700 leading-relaxed">
                More than just a bit of birthday cake, our collection of cake hampers mean you can have the cake and eat it too! From our bestselling Birthday Hamper to a Sweet Treats box, there's plenty to taste and savour.
              </p>
              <div className="flex space-x-4">
                <button className="bg-sweet-pink hover:bg-sweet-pink-dark text-white px-8 py-3 rounded-full font-medium transition-colors">
                  Add to Cart
                </button>
                <button className="border-2 border-sweet-pink text-sweet-pink hover:bg-sweet-pink hover:text-white px-8 py-3 rounded-full font-medium transition-colors">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Product Grid */}
        <ProductGrid />
      </main>

      <Footer />
    </div>
  )
}


