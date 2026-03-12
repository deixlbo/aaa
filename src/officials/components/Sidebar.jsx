import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, LogOut, Home, Users, FileText, AlertCircle, Briefcase, ShoppingCart, Newspaper, User } from 'lucide-react';

const menuItems = [
  { name: 'Dashboard', path: '/officials/dashboard', icon: Home },
  { name: 'Residents Management', path: '/officials/residents', icon: Users },
  { name: 'Document Processing', path: '/officials/documents', icon: FileText },
  { name: 'Blotter Management', path: '/officials/blotter', icon: AlertCircle },
  { name: 'Programs', path: '/officials/programs', icon: Briefcase },
  { name: 'Business Registry', path: '/officials/businesses', icon: ShoppingCart },
  { name: 'News & Announcements', path: '/officials/news', icon: Newspaper },
  { name: 'My Profile', path: '/officials/profile', icon: User },
];

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('officialsAuth');
    navigate('/officials/login');
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-blue-600 text-white rounded-lg"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="md:hidden fixed inset-0 bg-black/50 z-40"
        />
      )}

      <aside className={`fixed md:relative w-64 h-screen bg-gradient-to-b from-blue-700 to-indigo-600 text-white transform md:translate-x-0 transition-transform z-40 overflow-y-auto ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8 mt-12 md:mt-0">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center font-bold">
              BS
            </div>
            <h1 className="font-bold">Officials Portal</h1>
          </div>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => {
                    navigate(item.path);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${isActive ? 'bg-white/20 font-semibold' : 'hover:bg-white/10'}`}
                >
                  <Icon size={20} />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="absolute bottom-0 w-full border-t border-white/20">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-6 py-4 hover:bg-white/10 transition-colors"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
