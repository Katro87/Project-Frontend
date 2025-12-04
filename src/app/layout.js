'use client';
import { Inter } from "next/font/google";
import "./globals.css";
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({ children }) {
  const [user, setUser] = useState(null);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    // Check if user is logged in
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  useEffect(() => {
    // Protect routes
    if (user && (pathname === '/login' || pathname === '/signup')) {
      router.push('/'); // Redirect logged in users away from login/signup
    }
    
    if (!user && (pathname === '/write-review' || pathname === '/profile')) {
      router.push('/login'); // Redirect non-logged in users to login
    }
  }, [user, pathname, router]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    router.push('/');
  };

  return (
    <html lang="en">
      <body className={inter.className}>
        <header className="bg-white shadow p-4">
          <div className="container mx-auto flex justify-between items-center">
            <Link href="/" className="text-xl font-bold">ReviewHub</Link>
            
            <nav className="flex gap-4 items-center">
              <Link href="/" className="hover:text-green-600">Home</Link>
              <Link href="/about" className="hover:text-green-600">About</Link>
              <Link href="/contact" className="hover:text-green-600">Contact</Link>
              <Link href="/support" className="hover:text-green-600">Support</Link>
              
              {user ? (
                // Logged in user navigation
                <>
                  <Link href="/write-review" className="hover:text-green-600">
                    Write Review
                  </Link>
                  <Link href="/profile" className="hover:text-green-600">
                    Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                  >
                    Logout
                  </button>
                </>
              ) : (
                // Non-logged in user navigation
                <Link href="/login" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
                  Login/Signup
                </Link>
              )}
            </nav>
          </div>
        </header>
        
        <main>{children}</main>
        
        <footer className="bg-gray-800 text-white p-6 mt-8">
          <div className="container mx-auto text-center">
            <p>© 2024 ReviewHub - PostgreSQL Database Project</p>
          </div>
        </footer>
      </body>
    </html>
  );
}