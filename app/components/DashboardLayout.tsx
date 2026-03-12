'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X, Bell, LogOut, Home, FileText, Gavel, Newspaper, HandshakeIcon, Users, Building2, BarChart3, User, Settings } from 'lucide-react';
import Link from 'next/link';

interface DashboardLayoutProps {
  children: React.ReactNode;
  title: string;
  icon?: React.ReactNode;
}

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', href: '/dashboard', icon: Home },
  { id: 'residents', label: 'Residents', href: '/dashboard/residents', icon: Users },
  { id: 'documents', label: 'Documents', href: '/dashboard/documents', icon: FileText },
  { id: 'blotter', label: 'Blotter Reports', href: '/dashboard/blotter', icon: Gavel },
  { id: 'programs', label: 'Programs', href: '/dashboard/programs', icon: HandshakeIcon },
  { id: 'projects', label: 'Projects', href: '/dashboard/projects', icon: BarChart3 },
  { id: 'officials', label: 'Officials', href: '/dashboard/officials', icon: Users },
  { id: 'businesses', label: 'Businesses', href: '/dashboard/businesses', icon: Building2 },
  { id: 'news', label: 'News', href: '/dashboard/news', icon: Newspaper },
];

export function DashboardLayout({ children, title, icon }: DashboardLayoutProps) {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const auth = localStorage.getItem('auth');
    if (!auth) {
      router.push('/');
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('auth');
    router.push('/');
  };

  if (!isClient) return null;

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar Overlay Mobile */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:static top-0 left-0 w-64 h-screen bg-gradient-to-b from-emerald-700 to-emerald-600 text-white flex flex-col z-50 transform transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-6 border-b border-emerald-600">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-xl flex items-center justify-center font-bold text-lg">SAZ</div>
            <div>
              <h1 className="font-bold text-white">Santiago</h1>
              <p className="text-xs text-emerald-100">Barangay Portal</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          {NAV_ITEMS.map(item => {
            const Icon = item.icon;
            return (
              <Link key={item.id} href={item.href}>
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium hover:bg-white hover:bg-opacity-10 transition-all text-emerald-50 hover:text-white group"
                >
                  <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  <span>{item.label}</span>
                </button>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-emerald-600 space-y-2">
          <Link href="/dashboard/profile">
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium hover:bg-white hover:bg-opacity-10 transition-all text-emerald-50">
              <User className="w-5 h-5" />
              <span>Profile</span>
            </button>
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium hover:bg-red-500 hover:bg-opacity-20 transition-all text-emerald-50"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
          <div className="flex items-center justify-between px-4 md:px-8 py-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
              <div className="flex items-center gap-3">
                {icon && <div className="text-2xl">{icon}</div>}
                <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
              </div>
            </div>

            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative">
              <Bell className="w-6 h-6 text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-4 md:p-8 animate-in fade-in duration-500">
            {children}
          </div>
        </main>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-in {
          animation: fadeIn 0.4s ease-out;
        }
      `}</style>
    </div>
  );
}
