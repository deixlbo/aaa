'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Menu, X, LogOut, Home, FileText, AlertCircle, Newspaper, Zap, Users, User } from 'lucide-react';

const NavItems = [
  { label: 'Dashboard', icon: Home, path: '/residents/dashboard' },
  { label: 'Documents', icon: FileText, path: '/residents/documents' },
  { label: 'Blotter', icon: AlertCircle, path: '/residents/blotter' },
  { label: 'News', icon: Newspaper, path: '/residents/news' },
  { label: 'Programs', icon: Zap, path: '/residents/programs' },
  { label: 'About', icon: Users, path: '/residents/about' },
  { label: 'Profile', icon: User, path: '/residents/profile' },
];

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const router = useRouter();

  useEffect(() => {
    const auth = localStorage.getItem('residentsAuth');
    if (!auth) {
      router.push('/residents/login');
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('residentsAuth');
    router.push('/residents');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div
        className={`fixed md:relative w-64 bg-emerald-900 text-white h-screen flex flex-col transition-all duration-300 z-40 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="p-6 border-b border-emerald-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-400 rounded-lg flex items-center justify-center font-bold text-emerald-900">
              R
            </div>
            <div>
              <h1 className="font-bold">Resident Portal</h1>
              <p className="text-xs text-emerald-200">Barangay Santiago</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {NavItems.map((item) => (
            <button
              key={item.path}
              onClick={() => {
                setCurrentPage(item.path);
                router.push(item.path);
                setSidebarOpen(false);
              }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-emerald-800 transition-all font-medium text-sm"
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-emerald-800">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-700 transition-all font-medium text-sm text-red-200"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <div className="bg-white shadow-sm sticky top-0 z-30">
          <div className="flex items-center justify-between px-6 py-4">
            <h2 className="text-2xl font-bold text-emerald-900">Welcome Back!</h2>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden text-gray-700"
            >
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-auto p-4 md:p-8">
          <div className="max-w-6xl mx-auto space-y-6">
            {/* Stats Cards */}
            <div className="grid md:grid-cols-4 gap-4">
              {[
                { icon: '📄', label: 'Documents', value: '3' },
                { icon: '📰', label: 'Updates', value: '12' },
                { icon: '🎯', label: 'Programs', value: '5' },
                { icon: '👥', label: 'Officials', value: '8' },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all border-l-4 border-emerald-600"
                >
                  <div className="text-4xl mb-2">{stat.icon}</div>
                  <p className="text-gray-600 text-sm">{stat.label}</p>
                  <p className="text-3xl font-bold text-emerald-900">{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Quick Links */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="text-xl font-bold text-emerald-900 mb-4">Quick Actions</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <button
                  onClick={() => router.push('/residents/documents')}
                  className="p-4 border-2 border-emerald-200 rounded-xl hover:bg-emerald-50 transition-all"
                >
                  <p className="font-bold text-emerald-900">📄 Request Document</p>
                  <p className="text-sm text-gray-600 mt-1">Get official certificates</p>
                </button>
                <button
                  onClick={() => router.push('/residents/blotter')}
                  className="p-4 border-2 border-emerald-200 rounded-xl hover:bg-emerald-50 transition-all"
                >
                  <p className="font-bold text-emerald-900">⚖️ File Blotter</p>
                  <p className="text-sm text-gray-600 mt-1">Report incidents</p>
                </button>
                <button
                  onClick={() => router.push('/residents/news')}
                  className="p-4 border-2 border-emerald-200 rounded-xl hover:bg-emerald-50 transition-all"
                >
                  <p className="font-bold text-emerald-900">📰 Latest News</p>
                  <p className="text-sm text-gray-600 mt-1">Stay updated</p>
                </button>
              </div>
            </div>

            {/* Recent Activities */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="text-xl font-bold text-emerald-900 mb-4">Recent Activities</h3>
              <div className="space-y-3">
                {[
                  { type: '📄', title: 'Document Request', desc: 'Your barangay certificate is ready', time: '2 hours ago' },
                  { type: '📰', title: 'New Announcement', desc: 'Community program registration open', time: '5 hours ago' },
                  { type: '🎯', title: 'Program Update', desc: 'Health checkup scheduled for tomorrow', time: '1 day ago' },
                ].map((activity, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-4 p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition"
                  >
                    <span className="text-2xl">{activity.type}</span>
                    <div className="flex-1">
                      <p className="font-bold text-gray-900">{activity.title}</p>
                      <p className="text-sm text-gray-600">{activity.desc}</p>
                      <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
