'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import ResidentSidebar from './components/Sidebar';

const SAMPLE_NEWS = [
  { id: 1, title: 'Community Health Drive', date: '2025-01-15', category: 'Health', desc: 'Free health checkup and vaccination drive for all residents.' },
  { id: 2, title: 'Barangay Fiesta 2025', date: '2025-02-10', category: 'Event', desc: 'Join us for the annual fiesta celebration with games and performances.' },
  { id: 3, title: 'Road Maintenance Schedule', date: '2025-01-12', category: 'Infrastructure', desc: 'Main street will undergo maintenance from Jan 20-25. Thank you for your patience.' },
];

export default function NewsPage() {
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
            <h2 className="text-2xl font-bold text-emerald-900">News & Updates</h2>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden text-gray-700"
            >
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-4 md:p-8">
          <div className="max-w-4xl mx-auto space-y-6">
            {SAMPLE_NEWS.map((news) => (
              <div key={news.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all border-t-4 border-emerald-600">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <span className={`text-xs font-bold px-3 py-1 rounded-full text-white ${
                      news.category === 'Health' ? 'bg-red-600' :
                      news.category === 'Event' ? 'bg-blue-600' :
                      'bg-orange-600'
                    }`}>
                      {news.category}
                    </span>
                    <span className="text-xs text-gray-400">{news.date}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-emerald-900 mb-2">{news.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{news.desc}</p>
                  <button className="mt-4 text-emerald-600 font-medium hover:text-emerald-700 transition">
                    Read More →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
