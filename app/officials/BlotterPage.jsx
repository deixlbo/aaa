'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import OfficialsSidebar from './components/Sidebar';

export default function BlotterPage() {
  const [blotters, setBlotters] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const auth = localStorage.getItem('officialsAuth');
    if (!auth) router.push('/officials/login');

    const saved = JSON.parse(localStorage.getItem('blotters') || '[]');
    setBlotters(saved);
  }, [router]);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <OfficialsSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col">
        <div className="bg-white shadow-sm sticky top-0 z-30">
          <div className="flex items-center justify-between px-6 py-4">
            <h2 className="text-2xl font-bold text-blue-900">Blotter Reports</h2>
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="md:hidden text-gray-700">
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-4 md:p-8">
          <div className="max-w-6xl mx-auto">
            <div className="space-y-4">
              {blotters.length === 0 ? (
                <div className="bg-white rounded-2xl p-12 text-center">
                  <p className="text-2xl mb-4">⚖️</p>
                  <p className="text-gray-600 font-medium">No blotter reports yet</p>
                </div>
              ) : (
                blotters.map((b) => (
                  <div key={b.id} className="bg-white rounded-2xl p-6 shadow-sm border-l-4 border-red-600">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-gray-500 font-semibold mb-1">CASE ID</p>
                        <p className="font-bold text-blue-900">{b.caseId}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-semibold mb-1">TYPE</p>
                        <p className="font-bold text-blue-900">{b.type}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-semibold mb-1">COMPLAINANT</p>
                        <p className="font-bold text-blue-900">{b.complainant}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-semibold mb-1">RESPONDENT</p>
                        <p className="font-bold text-blue-900">{b.respondent}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
