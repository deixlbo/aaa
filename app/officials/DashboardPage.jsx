'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import OfficialsSidebar from './components/Sidebar';

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const auth = localStorage.getItem('officialsAuth');
    if (!auth) {
      router.push('/officials/login');
    }
  }, [router]);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <OfficialsSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col">
        <div className="bg-white shadow-sm sticky top-0 z-30">
          <div className="flex items-center justify-between px-6 py-4">
            <h2 className="text-2xl font-bold text-blue-900">Officials Dashboard</h2>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden text-gray-700"
            >
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-4 md:p-8">
          <div className="max-w-6xl mx-auto space-y-6">
            {/* Stats Cards */}
            <div className="grid md:grid-cols-4 gap-4">
              {[
                { icon: '👥', label: 'Total Residents', value: '5,234' },
                { icon: '📄', label: 'Pending Docs', value: '47' },
                { icon: '⚖️', label: 'Active Cases', value: '12' },
                { icon: '🏪', label: 'Businesses', value: '89' },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all border-l-4 border-blue-600"
                >
                  <div className="text-4xl mb-2">{stat.icon}</div>
                  <p className="text-gray-600 text-sm">{stat.label}</p>
                  <p className="text-3xl font-bold text-blue-900">{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="text-xl font-bold text-blue-900 mb-4">Quick Actions</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <button
                  onClick={() => router.push('/officials/residents')}
                  className="p-4 border-2 border-blue-200 rounded-xl hover:bg-blue-50 transition-all"
                >
                  <p className="font-bold text-blue-900">👥 Manage Residents</p>
                  <p className="text-sm text-gray-600 mt-1">Add/Edit resident info</p>
                </button>
                <button
                  onClick={() => router.push('/officials/documents')}
                  className="p-4 border-2 border-blue-200 rounded-xl hover:bg-blue-50 transition-all"
                >
                  <p className="font-bold text-blue-900">📄 Process Documents</p>
                  <p className="text-sm text-gray-600 mt-1">Approve/process requests</p>
                </button>
                <button
                  onClick={() => router.push('/officials/programs')}
                  className="p-4 border-2 border-blue-200 rounded-xl hover:bg-blue-50 transition-all"
                >
                  <p className="font-bold text-blue-900">🎯 Manage Programs</p>
                  <p className="text-sm text-gray-600 mt-1">Create community programs</p>
                </button>
              </div>
            </div>

            {/* Recent Activities */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="text-xl font-bold text-blue-900 mb-4">System Overview</h3>
              <div className="space-y-3">
                {[
                  { icon: '📈', title: 'System Status', desc: 'All systems operational' },
                  { icon: '✅', title: 'Data Backup', desc: 'Last backup: Today at 10:30 AM' },
                  { icon: '🔐', title: 'Security', desc: 'All systems secure' },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-4 p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition"
                  >
                    <span className="text-2xl">{item.icon}</span>
                    <div className="flex-1">
                      <p className="font-bold text-gray-900">{item.title}</p>
                      <p className="text-sm text-gray-600">{item.desc}</p>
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
