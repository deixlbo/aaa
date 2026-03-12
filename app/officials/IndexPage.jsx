'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Menu, X, LogOut } from 'lucide-react';

export default function OfficialsLanding() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('officialsAuth');
    router.push('/officials');
  };

  const isLoggedIn = typeof window !== 'undefined' && !!localStorage.getItem('officialsAuth');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                GOV
              </div>
              <div>
                <h1 className="font-bold text-blue-900 text-lg">Barangay Santiago</h1>
                <p className="text-xs text-gray-500">Officials Portal</p>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-6">
              {isLoggedIn ? (
                <>
                  <button
                    onClick={() => router.push('/officials/dashboard')}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
                  >
                    Dashboard
                  </button>
                  <button
                    onClick={handleLogout}
                    className="px-4 py-2 text-gray-700 hover:text-red-600 transition"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </>
              ) : (
                <button
                  onClick={() => router.push('/officials/login')}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
                >
                  Login
                </button>
              )}
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-gray-700"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-3">
              {isLoggedIn ? (
                <>
                  <button
                    onClick={() => router.push('/officials/dashboard')}
                    className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
                  >
                    Dashboard
                  </button>
                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-2 border-2 border-red-600 text-red-600 rounded-lg font-medium hover:bg-red-50 transition"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <button
                  onClick={() => router.push('/officials/login')}
                  className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
                >
                  Login
                </button>
              )}
            </div>
          )}
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <h2 className="text-5xl md:text-6xl font-bold text-blue-900 leading-tight">
              Officials Dashboard
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Manage barangay operations, oversee residents, process documents, and coordinate community programs efficiently.
            </p>
            <div className="flex gap-4 pt-4">
              {!isLoggedIn ? (
                <button
                  onClick={() => router.push('/officials/login')}
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-bold text-lg hover:shadow-lg transition transform hover:scale-105"
                >
                  Access Dashboard
                </button>
              ) : (
                <button
                  onClick={() => router.push('/officials/dashboard')}
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-bold text-lg hover:shadow-lg transition transform hover:scale-105"
                >
                  Go to Dashboard
                </button>
              )}
            </div>
          </div>
          <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl h-96 shadow-2xl flex items-center justify-center text-white text-6xl">
            🏛️
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-10 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="mb-2">Barangay Santiago Officials Portal • San Antonio, Zambales</p>
          <p className="text-blue-200 text-sm">© 2025 All rights reserved</p>
        </div>
      </footer>
    </div>
  );
}
