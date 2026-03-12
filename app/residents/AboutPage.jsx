'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import ResidentSidebar from './components/Sidebar';

const OFFICIALS = [
  { id: 1, name: 'Hon. Rolando Borja', position: 'Barangay Captain', contact: '0912-345-6789' },
  { id: 2, name: 'Maria Santos', position: 'Barangay Councilor', contact: '0912-345-6790' },
  { id: 3, name: 'Juan Dela Cruz', position: 'Barangay Councilor', contact: '0912-345-6791' },
  { id: 4, name: 'Rosa Garcia', position: 'SK Chairperson', contact: '0912-345-6792' },
  { id: 5, name: 'Luis Reyes', position: 'Barangay Secretary', contact: '0912-345-6793' },
  { id: 6, name: 'Elena Lopez', position: 'Barangay Treasurer', contact: '0912-345-6794' },
];

export default function AboutPage() {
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
            <h2 className="text-2xl font-bold text-emerald-900">About Us & Officials</h2>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden text-gray-700"
            >
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-4 md:p-8">
          <div className="max-w-6xl mx-auto space-y-8">
            {/* About Section */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border-l-4 border-emerald-600">
              <h3 className="text-3xl font-bold text-emerald-900 mb-4">Barangay Santiago</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Located in San Antonio, Zambales, Barangay Santiago is a vibrant community committed to the welfare and development of all residents. With a population of approximately 5,000 residents, we strive to provide quality services and foster community spirit.
              </p>
              <div className="grid md:grid-cols-3 gap-6 mt-6">
                <div className="text-center p-4 bg-emerald-50 rounded-lg">
                  <p className="text-3xl font-bold text-emerald-900">5</p>
                  <p className="text-sm text-gray-600 mt-1">Puroks</p>
                </div>
                <div className="text-center p-4 bg-emerald-50 rounded-lg">
                  <p className="text-3xl font-bold text-emerald-900">5000</p>
                  <p className="text-sm text-gray-600 mt-1">Residents</p>
                </div>
                <div className="text-center p-4 bg-emerald-50 rounded-lg">
                  <p className="text-3xl font-bold text-emerald-900">12</p>
                  <p className="text-sm text-gray-600 mt-1">Officials</p>
                </div>
              </div>
            </div>

            {/* Officials Section */}
            <div>
              <h3 className="text-2xl font-bold text-emerald-900 mb-6">Barangay Officials</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {OFFICIALS.map((official) => (
                  <div key={official.id} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all border-t-4 border-emerald-600">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-emerald-200 flex items-center justify-center font-bold text-emerald-900">
                        {official.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
                      </div>
                      <div className="flex-1">
                        <p className="font-bold text-emerald-900">{official.name}</p>
                        <p className="text-sm text-gray-600">{official.position}</p>
                        <p className="text-xs text-gray-400 mt-2">{official.contact}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mission & Vision */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-sm border-l-4 border-blue-600">
                <h4 className="text-xl font-bold text-emerald-900 mb-3">Our Mission</h4>
                <p className="text-gray-600">
                  To provide efficient and transparent governance while promoting the welfare, peace, and development of all residents through community engagement and inclusive programs.
                </p>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-sm border-l-4 border-purple-600">
                <h4 className="text-xl font-bold text-emerald-900 mb-3">Our Vision</h4>
                <p className="text-gray-600">
                  A progressive, peaceful, and prosperous Barangay Santiago where every resident is empowered to achieve their full potential and contribute to community growth.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
