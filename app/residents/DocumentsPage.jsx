'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Menu, X, LogOut, ArrowLeft, Plus, Trash2 } from 'lucide-react';
import ResidentSidebar from './components/Sidebar';

const DOC_TYPES = ['Barangay Certificate', 'Residency Certificate', 'Clearance', 'Business Permit'];

export default function DocumentsPage() {
  const [documents, setDocuments] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ type: DOC_TYPES[0], requestor: '', purpose: '', date: new Date().toISOString().split('T')[0] });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const auth = localStorage.getItem('residentsAuth');
    if (!auth) router.push('/residents/login');

    const saved = JSON.parse(localStorage.getItem('documents') || '[]');
    setDocuments(saved);
  }, [router]);

  const handleAdd = () => {
    if (form.requestor && form.purpose) {
      const newDoc = {
        id: Date.now(),
        ...form,
        status: 'pending',
        orderId: `ORD-${Date.now()}`,
      };
      const updated = [...documents, newDoc];
      setDocuments(updated);
      localStorage.setItem('documents', JSON.stringify(updated));
      setForm({ type: DOC_TYPES[0], requestor: '', purpose: '', date: new Date().toISOString().split('T')[0] });
      setShowForm(false);
    }
  };

  const handleDelete = (id) => {
    const updated = documents.filter(d => d.id !== id);
    setDocuments(updated);
    localStorage.setItem('documents', JSON.stringify(updated));
  };

  const getStatusColor = (status) => {
    const colors = { pending: 'yellow', approved: 'blue', processing: 'purple', completed: 'green', cancelled: 'red' };
    return colors[status] || 'gray';
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <ResidentSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <div className="bg-white shadow-sm sticky top-0 z-30">
          <div className="flex items-center justify-between px-6 py-4">
            <h2 className="text-2xl font-bold text-emerald-900">Document Requests</h2>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden text-gray-700"
            >
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-4 md:p-8">
          <div className="max-w-6xl mx-auto">
            <button
              onClick={() => setShowForm(!showForm)}
              className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all font-medium mb-6"
            >
              <Plus className="w-5 h-5" />
              Request Document
            </button>

            {showForm && (
              <div className="bg-white rounded-2xl p-6 shadow-sm mb-6 border-l-4 border-emerald-600">
                <h3 className="font-bold text-emerald-900 mb-4">New Document Request</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Document Type</label>
                    <select
                      value={form.type}
                      onChange={(e) => setForm({ ...form, type: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-emerald-600"
                    >
                      {DOC_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Requestor Name</label>
                    <input
                      type="text"
                      value={form.requestor}
                      onChange={(e) => setForm({ ...form, requestor: e.target.value })}
                      placeholder="Enter your name"
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-emerald-600"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Purpose</label>
                    <textarea
                      value={form.purpose}
                      onChange={(e) => setForm({ ...form, purpose: e.target.value })}
                      placeholder="Why do you need this document?"
                      rows={3}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-emerald-600 resize-none"
                    />
                  </div>
                </div>
                <div className="flex gap-3 mt-4">
                  <button
                    onClick={handleAdd}
                    className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all font-medium"
                  >
                    Submit Request
                  </button>
                  <button
                    onClick={() => setShowForm(false)}
                    className="px-6 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all font-medium"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {documents.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
                <p className="text-2xl mb-4">📄</p>
                <p className="text-gray-600 font-medium">No document requests yet</p>
                <p className="text-gray-500 text-sm mt-1">Click the button above to request your first document</p>
              </div>
            ) : (
              <div className="space-y-4">
                {documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all border-l-4 border-emerald-600"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="font-bold text-emerald-900">{doc.type}</p>
                        <p className="text-sm text-gray-600 mt-1">Requested by: {doc.requestor}</p>
                        <p className="text-sm text-gray-600">Purpose: {doc.purpose}</p>
                        <p className="text-xs text-gray-400 mt-2">Order ID: {doc.orderId}</p>
                      </div>
                      <div className="text-right">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-bold text-white bg-${getStatusColor(doc.status)}-600`}
                        >
                          {doc.status.charAt(0).toUpperCase() + doc.status.slice(1)}
                        </span>
                        <button
                          onClick={() => handleDelete(doc.id)}
                          className="block mt-3 text-red-600 hover:text-red-700 transition-all"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
