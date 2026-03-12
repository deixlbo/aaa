'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Menu, X, Plus, Trash2 } from 'lucide-react';
import ResidentSidebar from './components/Sidebar';

const CASE_TYPES = ['Noise Complaint', 'Property Dispute', 'Physical Altercation', 'Theft', 'Others'];

export default function BlotterPage() {
  const [blotters, setBlotters] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ type: CASE_TYPES[0], complainant: '', respondent: '', location: '', narrative: '' });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const auth = localStorage.getItem('residentsAuth');
    if (!auth) router.push('/residents/login');

    const saved = JSON.parse(localStorage.getItem('blotters') || '[]');
    setBlotters(saved);
  }, [router]);

  const handleAdd = () => {
    if (form.complainant && form.respondent && form.narrative) {
      const newBlotter = {
        id: Date.now(),
        ...form,
        caseId: `BLT-${Date.now()}`,
        status: 'new',
        date: new Date().toISOString().split('T')[0],
      };
      const updated = [...blotters, newBlotter];
      setBlotters(updated);
      localStorage.setItem('blotters', JSON.stringify(updated));
      setForm({ type: CASE_TYPES[0], complainant: '', respondent: '', location: '', narrative: '' });
      setShowForm(false);
    }
  };

  const handleDelete = (id) => {
    const updated = blotters.filter(b => b.id !== id);
    setBlotters(updated);
    localStorage.setItem('blotters', JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <ResidentSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col">
        <div className="bg-white shadow-sm sticky top-0 z-30">
          <div className="flex items-center justify-between px-6 py-4">
            <h2 className="text-2xl font-bold text-emerald-900">Blotter Reports</h2>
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
            <button
              onClick={() => setShowForm(!showForm)}
              className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all font-medium mb-6"
            >
              <Plus className="w-5 h-5" />
              File Blotter Report
            </button>

            {showForm && (
              <div className="bg-white rounded-2xl p-6 shadow-sm mb-6 border-l-4 border-red-600">
                <h3 className="font-bold text-emerald-900 mb-4">File New Blotter Report</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Case Type</label>
                    <select
                      value={form.type}
                      onChange={(e) => setForm({ ...form, type: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-emerald-600"
                    >
                      {CASE_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Complainant</label>
                    <input
                      type="text"
                      value={form.complainant}
                      onChange={(e) => setForm({ ...form, complainant: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-emerald-600"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Respondent</label>
                    <input
                      type="text"
                      value={form.respondent}
                      onChange={(e) => setForm({ ...form, respondent: e.target.value })}
                      placeholder="Other party name"
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-emerald-600"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Location</label>
                    <input
                      type="text"
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      placeholder="Where did this occur?"
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-emerald-600"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Narrative</label>
                    <textarea
                      value={form.narrative}
                      onChange={(e) => setForm({ ...form, narrative: e.target.value })}
                      placeholder="Describe the incident in detail"
                      rows={4}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-emerald-600 resize-none"
                    />
                  </div>
                </div>
                <div className="flex gap-3 mt-4">
                  <button
                    onClick={handleAdd}
                    className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all font-medium"
                  >
                    File Report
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

            {blotters.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
                <p className="text-2xl mb-4">⚖️</p>
                <p className="text-gray-600 font-medium">No blotter reports yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {blotters.map((blotter) => (
                  <div
                    key={blotter.id}
                    className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all border-l-4 border-red-600"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="font-bold text-emerald-900">{blotter.type}</p>
                        <p className="text-sm text-gray-600 mt-1">Complainant: {blotter.complainant}</p>
                        <p className="text-sm text-gray-600">Respondent: {blotter.respondent}</p>
                        <p className="text-sm text-gray-600">Location: {blotter.location}</p>
                        <p className="text-xs text-gray-400 mt-2">Case ID: {blotter.caseId} | Date: {blotter.date}</p>
                      </div>
                      <button
                        onClick={() => handleDelete(blotter.id)}
                        className="text-red-600 hover:text-red-700 transition-all"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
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
