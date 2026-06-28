import React from 'react';
import { Link } from 'react-router-dom';
import { Home, AlertTriangle } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-vita-gray flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <AlertTriangle size={64} className="text-vita-gold mx-auto mb-6" />
        <h1 className="text-7xl font-black text-vita-red mb-2">404</h1>
        <h2 className="text-2xl font-bold text-gray-800 mb-3">Page Not Found</h2>
        <p className="text-gray-500 mb-8">
          The page you're looking for doesn't exist or has been moved. Let's get you back on track.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link to="/" className="inline-flex items-center gap-2 bg-vita-red hover:bg-vita-red-dark text-white font-semibold px-6 py-2.5 rounded-lg transition-colors">
            <Home size={18} /> Go Home
          </Link>
          <Link to="/courses" className="inline-flex items-center gap-2 border-2 border-vita-red text-vita-red hover:bg-vita-red hover:text-white font-semibold px-6 py-2.5 rounded-lg transition-colors">
            View Courses
          </Link>
        </div>
      </div>
    </div>
  );
}
