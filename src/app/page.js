'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function Home() {
  const [reviews, setReviews] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check if user is logged in
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }

    // Read reviews from database
    fetch('http://localhost:3001/reviews')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setReviews(data);
      })
      .catch(err => console.log('Error:', err));
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Customer Reviews</h1>
      
      {/* Welcome message for logged in users */}
      {user && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
          <p className="font-bold">Welcome back, {user.name}!</p>
          <p>You can now write reviews.</p>
        </div>
      )}
      
      {/* For non-logged in users */}
      {!user && (
        <div className="bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded mb-6">
          <p>Please login or sign up to write your own reviews.</p>
        </div>
      )}

      {reviews.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-xl mb-4">No reviews yet.</p>
          {user ? (
            <Link href="/write-review" className="bg-green-600 text-white px-6 py-2 rounded">
              Write First Review
            </Link>
          ) : (
            <div>
              <Link href="/login" className="bg-green-600 text-white px-6 py-2 rounded mr-4">
                Login to Write Review
              </Link>
              <Link href="/signup" className="border border-green-600 text-green-600 px-6 py-2 rounded">
                Sign Up
              </Link>
            </div>
          )}
        </div>
      ) : (
        <>
          <div className="mb-6">
            <p className="text-gray-600">
              Showing {reviews.length} reviews from our database
            </p>
            {user && (
              <Link href="/write-review" className="inline-block bg-green-600 text-white px-6 py-2 rounded mt-2">
                + Write New Review
              </Link>
            )}
          </div>
          
          <div className="space-y-4">
            {reviews.map(review => (
              <div key={review.id} className="border p-4 rounded shadow">
                <h3 className="font-bold text-lg">{review.title}</h3>
                <p className="my-2">{review.content}</p>
                <div className="text-yellow-500">
                  {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                </div>
                <div className="text-gray-600 mt-2">
                  By: {review.user_name} • {new Date(review.created_at).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}