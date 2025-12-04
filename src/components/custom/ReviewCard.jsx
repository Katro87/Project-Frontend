'use client'

import { useState } from 'react'

export default function ReviewCard({ review }) {
  const [helpful, setHelpful] = useState(review.helpfulCount || 0)
  const [isHelpful, setIsHelpful] = useState(false)

  const handleHelpful = () => {
    if (!isHelpful) {
      setHelpful(helpful + 1)
      setIsHelpful(true)
    }
  }

  return (
    <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-4 gap-3">
        <div>
          <h3 className="font-semibold text-base sm:text-lg text-gray-900">{review.userName}</h3>
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  xmlns="http://www.w3.org/2000/svg"
                  className={`h-4 w-4 sm:h-5 sm:w-5 ${
                    i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                  }`}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-gray-600 text-sm">{review.date}</span>
          </div>
        </div>
        <div className="text-left sm:text-right">
          <div className="text-xs sm:text-sm text-gray-500">Reviewed</div>
          <div className="font-semibold text-gray-900">{review.companyName}</div>
        </div>
      </div>

      <h4 className="font-bold text-gray-900 text-base sm:text-lg mb-2">{review.title}</h4>
      <p className="text-gray-700 text-sm sm:text-base mb-4 line-clamp-3">{review.content}</p>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-4 border-t gap-3">
        <div className="flex items-center gap-2 sm:gap-4">
          <button
            onClick={handleHelpful}
            className={`flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1 rounded-full text-sm ${
              isHelpful 
                ? 'bg-green-100 text-green-700' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            } transition-colors`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
            </svg>
            <span>Helpful ({helpful})</span>
          </button>
          <button className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1 text-gray-600 hover:text-red-600 text-sm transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M3 6a3 3 0 013-3h10a1 1 0 01.8 1.6L14.25 8l2.55 3.4A1 1 0 0116 13H6a1 1 0 01-1-1V6z" clipRule="evenodd" />
            </svg>
            <span>Report</span>
          </button>
        </div>
        <div className="text-xs sm:text-sm text-gray-500">
          {review.experience || 'Verified Purchase'}
        </div>
      </div>
    </div>
  )
}