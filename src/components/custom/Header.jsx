'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 bg-green-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">R</span>
            </div>
            <span className="text-xl font-bold text-gray-800 hidden sm:inline">ReviewHub</span>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/categories" className="text-gray-600 hover:text-green-600 font-medium text-sm">
              Categories
            </Link>
            <Link href="/write-review" className="text-gray-600 hover:text-green-600 font-medium text-sm">
              Write a Review
            </Link>
            <Link href="/for-business" className="text-gray-600 hover:text-green-600 font-medium text-sm">
              For Business
            </Link>
          </nav>

          {/* Search Bar */}
          <div className="flex-1 max-w-lg">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for companies..."
                className="w-full px-4 py-2 pl-10 pr-4 border border-gray-300 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="absolute left-3 top-2.5 h-4 w-4 text-gray-400"
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center gap-3 shrink-0">
            <Link 
              href="/login" 
              className="px-3 py-1.5 text-gray-600 hover:text-green-600 font-medium text-sm"
            >
              Log in
            </Link>
            <Link 
              href="/signup" 
              className="px-4 py-1.5 bg-green-600 text-white rounded-full hover:bg-green-700 font-medium text-sm"
            >
              Sign up
            </Link>
          </div>
        </div>

        {/* Mobile Navigation */}
        <nav className="flex items-center gap-4 mt-3 md:hidden overflow-x-auto">
          <Link href="/categories" className="shrink-0 px-3 py-1.5 text-gray-600 hover:text-green-600 font-medium text-sm">
            Categories
          </Link>
          <Link href="/write-review" className="shrink-0 px-3 py-1.5 text-gray-600 hover:text-green-600 font-medium text-sm">
            Write Review
          </Link>
          <Link href="/for-business" className="shrink-0 px-3 py-1.5 text-gray-600 hover:text-green-600 font-medium text-sm">
            For Business
          </Link>
        </nav>
      </div>
    </header>
  );
}