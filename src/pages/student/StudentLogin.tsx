import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { GraduationCap, Lock, User, AlertCircle, ArrowLeft } from 'lucide-react';

export default function StudentLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { auth, login } = useAuth();
  const navigate = useNavigate();

  // If already logged in, redirect
  if (auth.isAuthenticated) {
    navigate('/', { replace: true });
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    // if (login(username, password)) {
      navigate('/');
    // } else {
      // setError('Invalid credentials. Try test / test123');
    // }
  };


console.log("Hi from user login")

  return (
    <div className="min-h-screen bg-gradient-to-br from-vita-dark to-[#2a1a2e] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-vita-red rounded-2xl flex items-center justify-center mx-auto mb-4">
            <GraduationCap size={36} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">SMVITA Student Portal</h1>
          <p className="text-gray-400 text-sm mt-1">Sign in to access the back-office panel</p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">
                <AlertCircle size={16} />
                {error}
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Username</label>
              <div className="relative">
                <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none"
                  placeholder="Enter username"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vita-red focus:border-transparent outline-none"
                  placeholder="Enter password"
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full bg-vita-red hover:bg-vita-red-dark text-white font-bold py-2.5 rounded-lg transition-colors"
            >
              Sign In
            </button>
          </form>

          <div className="mt-4 text-center text-xs text-gray-400">
            Demo: test / test123
          </div>
        </div>

        <div className="text-center mt-6">
          <Link to="/" className="text-gray-400 text-sm hover:text-white flex items-center justify-center gap-1 transition-colors">
            <ArrowLeft size={14} /> Back to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
