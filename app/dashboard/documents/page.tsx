'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/app/components/DashboardLayout';
import { useData, Document } from '@/app/hooks/useData';
import { Plus, Search, Filter, Printer, Trash2, Edit2 } from 'lucide-react';

const DOC_TYPES = [
  { name: 'Barangay Clearance', price: 100 },
  { name: 'Certificate of Residency', price: 150 },
  { name: 'Indigency Certificate', price: 0 },
  { name: 'Business Permit', price: 500 },
  { name: 'Good Moral Certificate', price: 0 },
];

const STATUSES = ['pending', 'approved', 'processing', 'completed', 'cancelled'];

export default function DocumentsPage() {
  const [documents, setDocuments] = useData<Document>('documents', []);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState({
    orderId: '',
    docType: 'Barangay Clearance',
    requestor: '',
    purpose: '',
    contact: '',
    date: new Date().toISOString().split('T')[0],
    status: 'pending',
  });

  const filtered = documents.filter(d => {
    const matchesSearch = d.requestor.toLowerCase().includes(search.toLowerCase()) ||
      d.docType.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = !statusFilter || d.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleSave = () => {
    if (!form.requestor || !form.purpose || !form.contact) {
      alert('Please fill in all required fields');
      return;
    }

    if (editingId) {
      setDocuments(documents.map(d => d.id === editingId ? { ...d, ...form } : d));
    } else {
      setDocuments([...documents, {
        id: Date.now(),
        ...form,
        orderId: `DOC-${Date.now()}`,
      }]);
    }
    resetForm();
  };

  const handleEdit = (doc: Document) => {
    setForm(doc);
    setEditingId(doc.id);
    setShowModal(true);
  };

  const handleDelete = (id: number) => {
    if (confirm('Delete this document?')) {
      setDocuments(documents.filter(d => d.id !== id));
    }
  };

  const cycleStatus = (id: number) => {
    setDocuments(documents.map(d => {
      if (d.id !== id) return d;
      const idx = STATUSES.indexOf(d.status);
      return { ...d, status: STATUSES[(idx + 1) % STATUSES.length] };
    }));
  };

  const resetForm = () => {
    setForm({
      orderId: '',
      docType: 'Barangay Clearance',
      requestor: '',
      purpose: '',
      contact: '',
      date: new Date().toISOString().split('T')[0],
      status: 'pending',
    });
    setEditingId(null);
    setShowModal(false);
  };

  return (
    <DashboardLayout title="Document Requests" icon="📄">
      <div className="space-y-6">
        {/* Controls */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex-1 flex flex-col sm:flex-row gap-3 w-full">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search requestor or type..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
            >
              <option value="">All Status</option>
              {STATUSES.map(s => (
                <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
              ))}
            </select>
          </div>
          <button
            onClick={() => {
              resetForm();
              setShowModal(true);
            }}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-semibold flex items-center gap-2 transition-colors w-full sm:w-auto justify-center"
          >
            <Plus className="w-5 h-5" />
            New Request
          </button>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Order ID</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Requestor</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Purpose</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filtered.map(doc => (
                  <tr key={doc.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-sm font-mono text-gray-900">{doc.orderId.slice(0, 15)}</td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{doc.docType}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{doc.requestor}</td>
                    <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">{doc.purpose}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        doc.status === 'completed' ? 'bg-green-100 text-green-800' :
                        doc.status === 'processing' ? 'bg-blue-100 text-blue-800' :
                        doc.status === 'approved' ? 'bg-emerald-100 text-emerald-800' :
                        doc.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                        'bg-amber-100 text-amber-800'
                      }`}>
                        {doc.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium space-x-2 flex">
                      <button
                        onClick={() => cycleStatus(doc.id)}
                        className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 px-3 py-1 rounded-lg transition-colors"
                        title="Cycle status"
                      >
                        ⚙️
                      </button>
                      <button
                        onClick={() => handleEdit(doc)}
                        className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 px-3 py-1 rounded-lg transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(doc.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50 px-3 py-1 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              <p>No documents found</p>
            </div>
          )}
        </div>

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-in fade-in">
            <div className="bg-white rounded-2xl p-6 md:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-in zoom-in duration-300">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">
                {editingId ? 'Edit Document Request' : 'New Document Request'}
              </h2>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Document Type *</label>
                  <select
                    value={form.docType}
                    onChange={(e) => setForm({ ...form, docType: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                  >
                    {DOC_TYPES.map(t => (
                      <option key={t.name} value={t.name}>{t.name} (₱{t.price})</option>
                    ))}
                  </select>
                </div>

                <input
                  type="text"
                  placeholder="Requestor Name *"
                  value={form.requestor}
                  onChange={(e) => setForm({ ...form, requestor: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />

                <textarea
                  placeholder="Purpose of Document *"
                  value={form.purpose}
                  onChange={(e) => setForm({ ...form, purpose: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  rows={3}
                />

                <input
                  type="tel"
                  placeholder="Contact Number *"
                  value={form.contact}
                  onChange={(e) => setForm({ ...form, contact: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />

                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                  >
                    {STATUSES.map(s => (
                      <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleSave}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
                >
                  {editingId ? 'Update' : 'Create'} Request
                </button>
                <button
                  onClick={resetForm}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-lg font-semibold transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes zoomIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-in { animation: fadeIn 0.3s ease-out; }
        .animate-in.zoom-in { animation: zoomIn 0.3s ease-out; }
      `}</style>
    </DashboardLayout>
  );
}
