'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Menu, X, LogOut } from 'lucide-react';

export default function ResidentsLanding() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('residentsAuth');
    router.push('/residents');
  };

  const isLoggedIn = typeof window !== 'undefined' && !!localStorage.getItem('residentsAuth');

  const handleLogin = () => {
    router.push('/residents/login');
  };

  const handleDashboard = () => {
    router.push('/residents/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50">
      {/* Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                SAZ
              </div>
              <div>
                <h1 className="font-bold text-emerald-900 text-lg">Barangay Santiago</h1>
                <p className="text-xs text-gray-500">Residents Portal</p>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-6">
              <a href="#about" className="text-gray-700 hover:text-emerald-600 font-medium text-sm transition">
                About
              </a>
              <a href="#services" className="text-gray-700 hover:text-emerald-600 font-medium text-sm transition">
                Services
              </a>
              <a href="#contact" className="text-gray-700 hover:text-emerald-600 font-medium text-sm transition">
                Contact
              </a>
              {isLoggedIn ? (
                <>
                  <button
                    onClick={handleDashboard}
                    className="px-6 py-2 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 transition"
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
                  onClick={handleLogin}
                  className="px-6 py-2 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 transition"
                >
                  Login
                </button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-gray-700"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-3">
              <a href="#about" className="block text-gray-700 hover:text-emerald-600 font-medium py-2">
                About
              </a>
              <a href="#services" className="block text-gray-700 hover:text-emerald-600 font-medium py-2">
                Services
              </a>
              <a href="#contact" className="block text-gray-700 hover:text-emerald-600 font-medium py-2">
                Contact
              </a>
              {isLoggedIn ? (
                <>
                  <button
                    onClick={handleDashboard}
                    className="w-full px-4 py-2 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 transition"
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
                  onClick={handleLogin}
                  className="w-full px-4 py-2 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 transition"
                >
                  Login
                </button>
              )}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <h2 className="text-5xl md:text-6xl font-bold text-emerald-900 leading-tight">
              Welcome to Barangay Santiago
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Your trusted community portal for accessing barangay services, documents, and updates. Connect with your local government and fellow residents.
            </p>
            <div className="flex gap-4 pt-4">
              {!isLoggedIn ? (
                <button
                  onClick={handleLogin}
                  className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl font-bold text-lg hover:shadow-lg transition transform hover:scale-105"
                >
                  Get Started
                </button>
              ) : (
                <button
                  onClick={handleDashboard}
                  className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl font-bold text-lg hover:shadow-lg transition transform hover:scale-105"
                >
                  Go to Dashboard
                </button>
              )}
              <button className="px-8 py-4 border-2 border-emerald-600 text-emerald-600 rounded-xl font-bold text-lg hover:bg-emerald-50 transition">
                Learn More
              </button>
            </div>
          </div>
          <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl h-96 shadow-2xl flex items-center justify-center text-white text-6xl">
            🏘
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="bg-white py-20 mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-4xl font-bold text-center text-emerald-900 mb-16">Our Services</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: '📄', title: 'Documents', desc: 'Request official documents and certificates' },
              { icon: '📰', title: 'News', desc: 'Stay updated with community announcements' },
              { icon: '🏘', title: 'Residents', desc: 'View resident directory and information' },
              { icon: '⚖️', title: 'Blotter', desc: 'File and view incident reports' },
              { icon: '🎯', title: 'Programs', desc: 'Participate in community programs' },
              { icon: '👥', title: 'Officials', desc: 'Connect with barangay leadership' },
            ].map((service, i) => (
              <div key={i} className="p-8 border-2 border-emerald-100 rounded-2xl hover:shadow-lg hover:border-emerald-300 transition">
                <div className="text-5xl mb-4">{service.icon}</div>
                <h4 className="text-xl font-bold text-emerald-900 mb-2">{service.title}</h4>
                <p className="text-gray-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-emerald-900 text-white py-10 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="mb-2">Barangay Santiago • San Antonio, Zambales</p>
          <p className="text-emerald-200 text-sm">© 2025 All rights reserved | Serving our community</p>
        </div>
      </footer>
    </div>
  );
}
