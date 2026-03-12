'use client';

import { useRouter } from 'next/navigation';
import { Home, Users, FileText, AlertCircle, Zap, Building2, Newspaper, User, LogOut } from 'lucide-react';

const NavItems = [
  { label: 'Dashboard', icon: Home, path: '/officials/dashboard' },
  { label: 'Residents', icon: Users, path: '/officials/residents' },
  { label: 'Documents', icon: FileText, path: '/officials/documents' },
  { label: 'Blotter', icon: AlertCircle, path: '/officials/blotter' },
  { label: 'Programs', icon: Zap, path: '/officials/programs' },
  { label: 'Businesses', icon: Building2, path: '/officials/businesses' },
  { label: 'News', icon: Newspaper, path: '/officials/news' },
  { label: 'Profile', icon: User, path: '/officials/profile' },
];

export default function OfficialsSidebar({ open, onClose }) {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('officialsAuth');
    router.push('/officials');
  };

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 md:hidden z-30"
          onClick={onClose}
        />
      )}
      <div
        className={`fixed md:relative w-64 bg-blue-900 text-white h-screen flex flex-col transition-all duration-300 z-40 ${
          open ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="p-6 border-b border-blue-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-400 rounded-lg flex items-center justify-center font-bold text-blue-900">
              O
            </div>
            <div>
              <h1 className="font-bold text-sm">Officials Portal</h1>
              <p className="text-xs text-blue-200">Barangay Santiago</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {NavItems.map((item) => (
            <button
              key={item.path}
              onClick={() => {
                router.push(item.path);
                onClose();
              }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-800 transition-all font-medium text-sm text-left"
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-blue-800 space-y-2">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-700 transition-all font-medium text-sm text-red-200"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </div>
    </>
  );
}
