export default function ProductGrid() {
  const products = Array(6).fill({
    name: "Angelic Rose Bouquet",
    price: "₹2559",
    image: "/api/placeholder/300/300"
  })

  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Featured Products</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product, index) => (
          <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            <div className="relative h-64 bg-gradient-to-br from-pink-50 to-rose-50">
              {/* Gift basket with various items */}
              <div className="absolute inset-4 flex items-center justify-center">
                {/* Main basket */}
                <div className="w-32 h-24 bg-amber-100 rounded-lg relative">
                  {/* Pink cupcake with rose decoration */}
                  <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-pink-200 rounded-full">
                    <div className="absolute top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-pink-300 rounded-full"></div>
                  </div>
                  
                  {/* Pink roses and green foliage */}
                  <div className="absolute -top-1 left-2 w-3 h-3 bg-pink-300 rounded-full"></div>
                  <div className="absolute -top-1 right-2 w-3 h-3 bg-pink-300 rounded-full"></div>
                  <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-green-300 rounded-full"></div>
                  
                  {/* Small jars */}
                  <div className="absolute bottom-2 left-2 w-4 h-6 bg-amber-200 rounded"></div>
                  <div className="absolute bottom-2 right-2 w-4 h-6 bg-amber-200 rounded"></div>
                  
                  {/* Bowls of nuts */}
                  <div className="absolute -left-2 bottom-4 w-6 h-4 bg-amber-100 rounded-full">
                    <div className="absolute top-1 left-1 w-1 h-1 bg-amber-600 rounded-full"></div>
                    <div className="absolute top-1 right-1 w-1 h-1 bg-amber-600 rounded-full"></div>
                  </div>
                  <div className="absolute -right-2 bottom-4 w-6 h-4 bg-amber-100 rounded-full">
                    <div className="absolute top-1 left-1 w-1 h-1 bg-amber-600 rounded-full"></div>
                    <div className="absolute top-1 right-1 w-1 h-1 bg-amber-600 rounded-full"></div>
                  </div>
                  
                  {/* Rectangular packages */}
                  <div className="absolute -left-4 top-4 w-3 h-8 bg-purple-300 rounded"></div>
                  <div className="absolute -right-4 top-4 w-3 h-8 bg-red-300 rounded"></div>
                </div>
              </div>
            </div>
            
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h3>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-sweet-pink">{product.price}</span>
                <button className="bg-sweet-pink hover:bg-sweet-pink-dark text-white px-4 py-2 rounded-full text-sm font-medium transition-colors">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}


