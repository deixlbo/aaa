'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/app/components/DashboardLayout';
import { useData, BlotterReport } from '@/app/hooks/useData';
import { Plus, Trash2, Eye } from 'lucide-react';

const INCIDENT_TYPES = ['Neighborhood Dispute', 'Noise Complaint', 'Property Issue', 'Threat/Harassment', 'Physical Altercation', 'Theft', 'Other'];

export default function BlotterPage() {
  const [blotters, setBlotters] = useData<BlotterReport>('blotters', []);
  const [tab, setTab] = useState<'file' | 'view'>('file');
  const [showModal, setShowModal] = useState(false);
  const [viewing, setViewing] = useState<BlotterReport | null>(null);
  const [form, setForm] = useState({
    recipient: '',
    subject: '',
    type: 'Neighborhood Dispute',
    date: new Date().toISOString().split('T')[0],
    time: '',
    location: '',
    persons: '',
    description: '',
  });

  const handleSubmit = () => {
    if (!form.recipient || !form.subject || !form.description) {
      alert('Please fill in required fields');
      return;
    }

    const newReport: BlotterReport = {
      id: `BLT-${Date.now()}`,
      ...form,
      dateFiled: new Date().toISOString(),
      status: 'Pending',
    };

    setBlotters([...blotters, newReport]);
    setForm({
      recipient: '',
      subject: '',
      type: 'Neighborhood Dispute',
      date: new Date().toISOString().split('T')[0],
      time: '',
      location: '',
      persons: '',
      description: '',
    });
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this report?')) {
      setBlotters(blotters.filter(b => b.id !== id));
    }
  };

  const pendingReports = blotters.filter(b => ['Pending', 'Under Investigation'].includes(b.status));
  const resolvedReports = blotters.filter(b => ['Resolved', 'Closed'].includes(b.status));

  return (
    <DashboardLayout title="Blotter Reports" icon="⚖️">
      <div className="space-y-6">
        {/* Tabs */}
        <div className="flex gap-2 border-b border-gray-200">
          <button
            onClick={() => setTab('file')}
            className={`px-6 py-3 font-semibold border-b-2 transition-colors ${
              tab === 'file'
                ? 'border-emerald-600 text-emerald-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            File Report
          </button>
          <button
            onClick={() => setTab('view')}
            className={`px-6 py-3 font-semibold border-b-2 transition-colors ${
              tab === 'view'
                ? 'border-emerald-600 text-emerald-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            View Reports ({blotters.length})
          </button>
        </div>

        {tab === 'file' && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-bold mb-6 text-gray-900">File a Blotter Report</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Send to Recipient *</label>
                <select
                  value={form.recipient}
                  onChange={(e) => setForm({ ...form, recipient: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                >
                  <option value="">Select Recipient</option>
                  <option>Barangay Captain</option>
                  <option>Barangay Secretary</option>
                  <option>Kagawad</option>
                  <option>Barangay Tanod</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Incident Type *</label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                  >
                    {INCIDENT_TYPES.map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <input
                  type="text"
                  placeholder="Subject of Incident *"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <input
                  type="time"
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <input
                  type="text"
                  placeholder="Location"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <input
                type="text"
                placeholder="Persons Involved (Optional)"
                value={form.persons}
                onChange={(e) => setForm({ ...form, persons: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />

              <textarea
                placeholder="Detailed Description of Incident *"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                rows={4}
              />

              <button
                onClick={handleSubmit}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                Submit Blotter Report
              </button>
            </div>
          </div>
        )}

        {tab === 'view' && (
          <div className="space-y-6">
            {/* Pending Reports */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-bold mb-4 text-gray-900">Pending/Under Investigation</h3>
              {pendingReports.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No pending reports</p>
              ) : (
                <div className="space-y-2">
                  {pendingReports.map(report => (
                    <div key={report.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <div>
                        <p className="font-semibold text-gray-900">{report.subject}</p>
                        <p className="text-sm text-gray-600">{report.type} • {report.date}</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setViewing(report)}
                          className="text-blue-600 hover:bg-blue-50 px-3 py-1 rounded-lg transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(report.id)}
                          className="text-red-600 hover:bg-red-50 px-3 py-1 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Resolved Reports */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-bold mb-4 text-gray-900">Resolved/Closed</h3>
              {resolvedReports.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No resolved reports</p>
              ) : (
                <div className="space-y-2">
                  {resolvedReports.map(report => (
                    <div key={report.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors opacity-75">
                      <div>
                        <p className="font-semibold text-gray-900">{report.subject}</p>
                        <p className="text-sm text-gray-600">{report.type} • {report.date}</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setViewing(report)}
                          className="text-blue-600 hover:bg-blue-50 px-3 py-1 rounded-lg transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(report.id)}
                          className="text-red-600 hover:bg-red-50 px-3 py-1 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* View Modal */}
        {viewing && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-in fade-in">
            <div className="bg-white rounded-2xl p-6 md:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-in zoom-in duration-300">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">Report Details</h2>

              <div className="space-y-3 mb-6 text-sm">
                {[
                  ['Report ID', viewing.id],
                  ['Subject', viewing.subject],
                  ['Type', viewing.type],
                  ['Date', viewing.date],
                  ['Time', viewing.time],
                  ['Location', viewing.location],
                  ['Recipient', viewing.recipient],
                  ['Persons Involved', viewing.persons || 'N/A'],
                  ['Status', viewing.status],
                  ['Filed On', new Date(viewing.dateFiled).toLocaleString()],
                ].map(([label, value]) => (
                  <div key={label as string} className="flex border-b border-gray-200 pb-2">
                    <span className="font-semibold text-gray-700 w-32">{label}</span>
                    <span className="text-gray-600">{value}</span>
                  </div>
                ))}
              </div>

              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <p className="text-sm font-semibold text-gray-700 mb-2">Description</p>
                <p className="text-sm text-gray-600 whitespace-pre-wrap">{viewing.description}</p>
              </div>

              <button
                onClick={() => setViewing(null)}
                className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-lg font-semibold transition-colors"
              >
                Close
              </button>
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
