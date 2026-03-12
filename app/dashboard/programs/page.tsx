'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/app/components/DashboardLayout';
import { useData, Program } from '@/app/hooks/useData';
import { Plus, Trash2, Edit2, Eye } from 'lucide-react';

const PROGRAM_TYPES = ['Health', 'Education', 'Livelihood', 'Social', 'Environment', 'Peace & Order', 'DRRM', 'GAD', 'Youth'];
const STATUSES = ['Planning', 'Active', 'Completed', 'Suspended'];

export default function ProgramsPage() {
  const [programs, setPrograms] = useData<Program>('programs', []);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [viewing, setViewing] = useState<Program | null>(null);
  const [form, setForm] = useState({
    name: '',
    type: 'Health',
    beneficiaries: '',
    beneficiaryCount: '',
    budget: '',
    source: '',
    start: '',
    end: '',
    status: 'Planning',
    head: '',
    desc: '',
    activities: '',
    output: '',
  });

  const filtered = programs.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesType = !typeFilter || p.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const handleSave = () => {
    if (!form.name) {
      alert('Program name is required');
      return;
    }

    if (editingId) {
      setPrograms(programs.map(p => p.id === editingId ? { ...p, ...form, budget: parseFloat(form.budget) || 0, beneficiaryCount: parseInt(form.beneficiaryCount) || 0 } : p));
    } else {
      setPrograms([...programs, {
        id: Date.now(),
        ...form,
        budget: parseFloat(form.budget) || 0,
        beneficiaryCount: parseInt(form.beneficiaryCount) || 0,
      }]);
    }
    resetForm();
  };

  const handleDelete = (id: number) => {
    if (confirm('Delete this program?')) {
      setPrograms(programs.filter(p => p.id !== id));
    }
  };

  const resetForm = () => {
    setForm({
      name: '',
      type: 'Health',
      beneficiaries: '',
      beneficiaryCount: '',
      budget: '',
      source: '',
      start: '',
      end: '',
      status: 'Planning',
      head: '',
      desc: '',
      activities: '',
      output: '',
    });
    setEditingId(null);
    setShowModal(false);
  };

  return (
    <DashboardLayout title="Community Programs" icon="🤲">
      <div className="space-y-6">
        {/* Controls */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex-1 flex gap-3 w-full">
            <input
              type="text"
              placeholder="Search programs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
            >
              <option value="">All Types</option>
              {PROGRAM_TYPES.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <button
            onClick={() => {
              resetForm();
              setShowModal(true);
            }}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-semibold flex items-center gap-2 transition-colors w-full md:w-auto justify-center"
          >
            <Plus className="w-5 h-5" />
            Add Program
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(program => (
            <div key={program.id} className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-bold text-gray-900 flex-1">{program.name}</h3>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap ${
                    program.status === 'Active' ? 'bg-green-100 text-green-800' :
                    program.status === 'Completed' ? 'bg-blue-100 text-blue-800' :
                    program.status === 'Suspended' ? 'bg-red-100 text-red-800' :
                    'bg-amber-100 text-amber-800'
                  }`}>
                    {program.status}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-3">{program.type}</p>
                <p className="text-sm text-gray-600 line-clamp-2">{program.desc}</p>
              </div>

              <div className="px-6 py-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Budget:</span>
                  <span className="font-semibold text-gray-900">₱{(program.budget || 0).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Beneficiaries:</span>
                  <span className="font-semibold text-gray-900">{program.beneficiaryCount || 0}</span>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-gray-200 flex gap-2">
                <button
                  onClick={() => setViewing(program)}
                  className="flex-1 text-blue-600 hover:bg-blue-50 px-3 py-2 rounded-lg transition-colors flex items-center justify-center gap-1 font-medium text-sm"
                >
                  <Eye className="w-4 h-4" />
                  View
                </button>
                <button
                  onClick={() => {
                    setForm({ ...program, budget: String(program.budget), beneficiaryCount: String(program.beneficiaryCount) });
                    setEditingId(program.id);
                    setShowModal(true);
                  }}
                  className="flex-1 text-emerald-600 hover:bg-emerald-50 px-3 py-2 rounded-lg transition-colors flex items-center justify-center gap-1 font-medium text-sm"
                >
                  <Edit2 className="w-4 h-4" />
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(program.id)}
                  className="text-red-600 hover:bg-red-50 px-3 py-2 rounded-lg transition-colors flex items-center justify-center"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <p className="text-lg">No programs found</p>
          </div>
        )}

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-in fade-in">
            <div className="bg-white rounded-2xl p-6 md:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-in zoom-in duration-300">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">
                {editingId ? 'Edit Program' : 'Add Program'}
              </h2>

              <div className="space-y-4 mb-6">
                <input
                  type="text"
                  placeholder="Program Name *"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />

                <div className="grid grid-cols-2 gap-4">
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                  >
                    {PROGRAM_TYPES.map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>

                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                  >
                    {STATUSES.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="number"
                    placeholder="Budget"
                    value={form.budget}
                    onChange={(e) => setForm({ ...form, budget: e.target.value })}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <input
                    type="number"
                    placeholder="No. of Beneficiaries"
                    value={form.beneficiaryCount}
                    onChange={(e) => setForm({ ...form, beneficiaryCount: e.target.value })}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <input
                  type="text"
                  placeholder="Budget Source"
                  value={form.source}
                  onChange={(e) => setForm({ ...form, source: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />

                <input
                  type="text"
                  placeholder="Program Head"
                  value={form.head}
                  onChange={(e) => setForm({ ...form, head: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />

                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="date"
                    value={form.start}
                    onChange={(e) => setForm({ ...form, start: e.target.value })}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <input
                    type="date"
                    value={form.end}
                    onChange={(e) => setForm({ ...form, end: e.target.value })}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <textarea
                  placeholder="Description"
                  value={form.desc}
                  onChange={(e) => setForm({ ...form, desc: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  rows={2}
                />

                <textarea
                  placeholder="Key Activities"
                  value={form.activities}
                  onChange={(e) => setForm({ ...form, activities: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  rows={2}
                />

                <textarea
                  placeholder="Expected Output"
                  value={form.output}
                  onChange={(e) => setForm({ ...form, output: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  rows={2}
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleSave}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
                >
                  {editingId ? 'Update' : 'Add'} Program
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

        {/* View Modal */}
        {viewing && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-in fade-in">
            <div className="bg-white rounded-2xl p-6 md:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-in zoom-in duration-300">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">{viewing.name}</h2>

              <div className="space-y-4 mb-6">
                {[
                  ['Type', viewing.type],
                  ['Status', viewing.status],
                  ['Budget', `₱${(viewing.budget || 0).toLocaleString()}`],
                  ['Source', viewing.source || '—'],
                  ['Head', viewing.head || '—'],
                  ['Start Date', viewing.start || '—'],
                  ['End Date', viewing.end || '—'],
                  ['Beneficiaries', viewing.beneficiaryCount || 0],
                ].map(([label, value]) => (
                  <div key={label as string} className="flex justify-between text-sm">
                    <span className="font-medium text-gray-700">{label}</span>
                    <span className="text-gray-900">{value}</span>
                  </div>
                ))}
              </div>

              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <p className="font-semibold text-gray-700 mb-2">Description</p>
                <p className="text-sm text-gray-600">{viewing.desc || '—'}</p>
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
