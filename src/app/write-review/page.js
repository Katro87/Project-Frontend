'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function WriteReview() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({
    title: '',
    content: '',
    rating: 5
  });

  useEffect(() => {
    // Check if user is logged in
    const userData = localStorage.getItem('user');
    if (!userData) {
      alert('Please login first');
      router.push('/login');
    } else {
      setUser(JSON.parse(userData));
    }
  }, [router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!user) {
      alert('Please login first');
      return;
    }

    // Save review to database
    const response = await fetch('http://localhost:3001/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        userId: user.id
      }),
    });
    
    if (response.ok) {
      alert('Review saved to database!');
      setForm({ title: '', content: '', rating: 5 });
      router.push('/'); // Go back to home
    } else {
      alert('Failed to save review');
    }
  };

  if (!user) {
    return (
      <div className="p-8 text-center">
        <p>Checking login status...</p>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Write a Review</h1>
      <p className="mb-6">Logged in as: <span className="font-bold">{user.name}</span></p>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1">Title:</label>
          <input
            type="text"
            value={form.title}
            onChange={e => setForm({...form, title: e.target.value})}
            className="w-full p-2 border rounded"
            placeholder="What was your experience?"
            required
          />
        </div>
        
        <div>
          <label className="block mb-1">Review:</label>
          <textarea
            value={form.content}
            onChange={e => setForm({...form, content: e.target.value})}
            className="w-full p-2 border rounded h-40"
            placeholder="Share details about your experience..."
            required
          />
        </div>
        
        <div>
          <label className="block mb-1">Rating:</label>
          <div className="flex gap-1">
            {[1,2,3,4,5].map(star => (
              <button
                type="button"
                key={star}
                onClick={() => setForm({...form, rating: star})}
                className={`text-3xl ${star <= form.rating ? 'text-yellow-500' : 'text-gray-300'}`}
              >
                ★
              </button>
            ))}
          </div>
          <p className="mt-1">Selected: {form.rating} star(s)</p>
        </div>
        
        <div className="flex gap-4">
          <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded">
            Save to Database
          </button>
          <button
            type="button"
            onClick={() => router.push('/')}
            className="border border-gray-300 px-6 py-2 rounded"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}