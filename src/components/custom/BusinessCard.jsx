import { Star, MapPin, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export default function BusinessCard({ business }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-all hover:border-green-500">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
            <div className="text-2xl font-bold text-gray-700">{business.name.charAt(0)}</div>
          </div>
          <div>
            <Link href={`/business/${business.id}`} className="group">
              <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-600">
                {business.name}
                <ExternalLink className="inline ml-2 h-4 w-4" />
              </h3>
            </Link>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex items-center">
                <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                <span className="ml-1 font-semibold">{business.rating}</span>
                <span className="text-gray-500 ml-1">({business.reviewCount} reviews)</span>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                business.category === 'Excellent' ? 'bg-green-100 text-green-800' :
                business.category === 'Great' ? 'bg-blue-100 text-blue-800' :
                'bg-yellow-100 text-yellow-800'
              }`}>
                {business.category}
              </span>
            </div>
            <div className="flex items-center gap-1 mt-2 text-gray-600">
              <MapPin className="h-4 w-4" />
              <span>{business.location}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Service</span>
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < Math.floor(business.serviceRating) 
                    ? 'text-yellow-400 fill-yellow-400' 
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Value</span>
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < Math.floor(business.valueRating) 
                    ? 'text-yellow-400 fill-yellow-400' 
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <Link 
        href={`/business/${business.id}`}
        className="mt-6 block w-full text-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
      >
        View Reviews
      </Link>
    </div>
  );
}