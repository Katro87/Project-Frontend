import Link from 'next/link'

export default function HeroSection() {
  return (
    <section className="py-12 md:py-20 bg-gradient-to-r from-green-50 to-blue-50">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6">
          Find trusted reviews for any business
        </h1>
        <p className="text-lg sm:text-xl text-gray-600 mb-8 sm:mb-10 max-w-3xl mx-auto">
          Join millions who trust our platform to make better purchasing decisions. 
          Read real reviews from real customers.
        </p>
        
        {/* Search in Hero */}
        <div className="max-w-2xl mx-auto mb-8 sm:mb-12">
          <div className="relative">
            <input
              type="text"
              placeholder="Search for companies, products, or services..."
              className="w-full px-4 sm:px-6 py-3 sm:py-4 pl-10 sm:pl-12 text-base sm:text-lg border border-gray-300 rounded-full shadow-lg focus:outline-none focus:ring-3 focus:ring-green-500 focus:border-transparent"
            />
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="absolute left-3 sm:left-4 top-3 sm:top-4 h-5 w-5 sm:h-6 sm:w-6 text-gray-400"
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <button className="absolute right-2 top-2 px-4 sm:px-6 py-1.5 sm:py-2 bg-green-600 text-white rounded-full hover:bg-green-700 font-medium text-sm sm:text-base transition-colors">
              Search
            </button>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
          <Link 
            href="/write-review" 
            className="px-6 sm:px-8 py-3 bg-green-600 text-white rounded-full hover:bg-green-700 font-medium text-base sm:text-lg inline-flex items-center justify-center transition-colors"
          >
            Write a Review
          </Link>
          <Link 
            href="/categories" 
            className="px-6 sm:px-8 py-3 bg-white text-green-600 border border-green-600 rounded-full hover:bg-green-50 font-medium text-base sm:text-lg inline-flex items-center justify-center transition-colors"
          >
            Browse Categories
          </Link>
        </div>
      </div>
    </section>
  )
}