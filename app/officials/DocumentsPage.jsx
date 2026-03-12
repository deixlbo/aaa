'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import OfficialsSidebar from './components/Sidebar';

const STATUSES = ['pending', 'approved', 'processing', 'completed'];

export default function DocumentsPage() {
  const [documents, setDocuments] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const auth = localStorage.getItem('officialsAuth');
    if (!auth) router.push('/officials/login');

    const saved = JSON.parse(localStorage.getItem('documents') || '[]');
    setDocuments(saved);
  }, [router]);

  const cycleStatus = (id) => {
    const updated = documents.map(d => {
      if (d.id !== id) return d;
      const idx = STATUSES.indexOf(d.status);
      return { ...d, status: STATUSES[(idx + 1) % STATUSES.length] };
    });
    setDocuments(updated);
    localStorage.setItem('documents', JSON.stringify(updated));
  };

  const getStatusColor = (status) => {
    const colors = { pending: 'yellow', approved: 'blue', processing: 'purple', completed: 'green' };
    return colors[status] || 'gray';
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <OfficialsSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col">
        <div className="bg-white shadow-sm sticky top-0 z-30">
          <div className="flex items-center justify-between px-6 py-4">
            <h2 className="text-2xl font-bold text-blue-900">Document Requests</h2>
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
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-100 border-b">
                    <tr>
                      <th className="px-6 py-3 text-left text-sm font-bold text-gray-900">Order ID</th>
                      <th className="px-6 py-3 text-left text-sm font-bold text-gray-900">Type</th>
                      <th className="px-6 py-3 text-left text-sm font-bold text-gray-900">Requestor</th>
                      <th className="px-6 py-3 text-left text-sm font-bold text-gray-900">Purpose</th>
                      <th className="px-6 py-3 text-left text-sm font-bold text-gray-900">Status</th>
                      <th className="px-6 py-3 text-left text-sm font-bold text-gray-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {documents.map((doc) => (
                      <tr key={doc.id} className="border-b hover:bg-gray-50 transition">
                        <td className="px-6 py-4 font-mono text-xs">{doc.orderId}</td>
                        <td className="px-6 py-4">{doc.type}</td>
                        <td className="px-6 py-4">{doc.requestor}</td>
                        <td className="px-6 py-4 text-sm">{doc.purpose}</td>
                        <td className="px-6 py-4">
                          <span className={`text-xs font-bold px-3 py-1 rounded-full text-white bg-${getStatusColor(doc.status)}-600`}>
                            {doc.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => cycleStatus(doc.id)}
                            className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-all"
                          >
                            Next Status
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
