import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Sidebar from './components/Sidebar';

export default function OfficialsPortal() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const auth = localStorage.getItem('officialsAuth');
    const isLoginPage = location.pathname === '/officials/login';
    
    if (!auth && !isLoginPage) {
      navigate('/officials/login');
    }
  }, [navigate, location.pathname]);

  return (
    <div className="flex h-screen bg-gray-50 font-poppins overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto md:pt-0 pt-16">
        <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
          <Outlet />
        </div>
      </main>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
