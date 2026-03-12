'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import ResidentSidebar from './components/Sidebar';

const PROGRAMS = [
  { id: 1, name: 'Scholarship Program', desc: 'Educational assistance for deserving residents', beneficiaries: 45, status: 'Active' },
  { id: 2, name: 'Health Checkup Drive', desc: 'Free medical services for all residents', beneficiaries: 120, status: 'Active' },
  { id: 3, name: 'Skills Training', desc: 'Livelihood and vocational training', beneficiaries: 30, status: 'Active' },
  { id: 4, name: 'Disaster Relief', desc: 'Emergency assistance during calamities', beneficiaries: 0, status: 'Standby' },
];

export default function ProgramsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const auth = localStorage.getItem('residentsAuth');
    if (!auth) router.push('/residents/login');
  }, [router]);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <ResidentSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col">
        <div className="bg-white shadow-sm sticky top-0 z-30">
          <div className="flex items-center justify-between px-6 py-4">
            <h2 className="text-2xl font-bold text-emerald-900">Community Programs</h2>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden text-gray-700"
            >
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-4 md:p-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              {PROGRAMS.map((prog) => (
                <div key={prog.id} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all border-l-4 border-emerald-600">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-xl font-bold text-emerald-900">{prog.name}</h3>
                    <span className={`text-xs font-bold px-3 py-1 rounded-full text-white ${
                      prog.status === 'Active' ? 'bg-green-600' : 'bg-gray-600'
                    }`}>
                      {prog.status}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">{prog.desc}</p>
                  <div className="bg-emerald-50 rounded-lg p-3">
                    <p className="text-xs text-gray-600">Beneficiaries</p>
                    <p className="text-2xl font-bold text-emerald-900">{prog.beneficiaries}</p>
                  </div>
                  <button className="mt-4 w-full px-4 py-2 border-2 border-emerald-600 text-emerald-600 rounded-lg hover:bg-emerald-50 transition-all font-medium">
                    Learn More
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
