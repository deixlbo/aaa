'use client';

import { useRouter } from 'next/navigation';
import { Home, FileText, AlertCircle, Newspaper, Zap, Users, User, LogOut } from 'lucide-react';

const NavItems = [
  { label: 'Dashboard', icon: Home, path: '/residents/dashboard' },
  { label: 'Documents', icon: FileText, path: '/residents/documents' },
  { label: 'Blotter', icon: AlertCircle, path: '/residents/blotter' },
  { label: 'News', icon: Newspaper, path: '/residents/news' },
  { label: 'Programs', icon: Zap, path: '/residents/programs' },
  { label: 'About', icon: Users, path: '/residents/about' },
  { label: 'Profile', icon: User, path: '/residents/profile' },
];

export default function ResidentSidebar({ open, onClose }) {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('residentsAuth');
    router.push('/residents');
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
        className={`fixed md:relative w-64 bg-emerald-900 text-white h-screen flex flex-col transition-all duration-300 z-40 ${
          open ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="p-6 border-b border-emerald-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-400 rounded-lg flex items-center justify-center font-bold text-emerald-900">
              R
            </div>
            <div>
              <h1 className="font-bold text-sm">Resident Portal</h1>
              <p className="text-xs text-emerald-200">Barangay Santiago</p>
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
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-emerald-800 transition-all font-medium text-sm text-left"
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-emerald-800 space-y-2">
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
