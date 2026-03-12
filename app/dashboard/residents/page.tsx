'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/app/components/DashboardLayout';
import { useData, Resident } from '@/app/hooks/useData';
import { Plus, Edit2, Trash2, Search, Filter, ChevronDown } from 'lucide-react';

export default function ResidentsPage() {
  const [residents, setResidents] = useData<Resident>('residents', []);
  const [search, setSearch] = useState('');
  const [purokFilter, setPurokFilter] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    age: '',
    gender: 'Male',
    civil: 'Single',
    purok: '1',
    contact: '',
    address: '',
    indigent: false,
  });

  const filtered = residents.filter(r => {
    const fullName = `${r.firstName} ${r.lastName}`.toLowerCase();
    const matchesSearch = fullName.includes(search.toLowerCase());
    const matchesPurok = !purokFilter || r.purok === purokFilter;
    return matchesSearch && matchesPurok;
  });

  const handleSave = () => {
    if (!form.firstName || !form.lastName) {
      alert('Please fill in required fields');
      return;
    }

    if (editingId) {
      setResidents(residents.map(r => r.id === editingId ? { ...r, ...form, age: parseInt(form.age) } : r));
    } else {
      setResidents([...residents, {
        id: Date.now(),
        ...form,
        age: parseInt(form.age),
        regDate: new Date().toISOString().split('T')[0],
      }]);
    }
    resetForm();
  };

  const handleEdit = (resident: Resident) => {
    setForm({ ...resident, age: String(resident.age) });
    setEditingId(resident.id);
    setShowModal(true);
  };

  const handleDelete = (id: number) => {
    if (confirm('Delete this resident?')) {
      setResidents(residents.filter(r => r.id !== id));
    }
  };

  const resetForm = () => {
    setForm({
      firstName: '',
      lastName: '',
      age: '',
      gender: 'Male',
      civil: 'Single',
      purok: '1',
      contact: '',
      address: '',
      indigent: false,
    });
    setEditingId(null);
    setShowModal(false);
  };

  return (
    <DashboardLayout title="Residents Management" icon="👥">
      <div className="space-y-6">
        {/* Controls */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex-1 flex flex-col sm:flex-row gap-3 w-full">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search residents..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <select
              value={purokFilter}
              onChange={(e) => setPurokFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
            >
              <option value="">All Puroks</option>
              {['1', '2', '3', '4', '5'].map(p => (
                <option key={p} value={p}>Purok {p}</option>
              ))}
            </select>
          </div>
          <button
            onClick={() => {
              resetForm();
              setShowModal(true);
            }}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-semibold flex items-center gap-2 transition-colors whitespace-nowrap w-full sm:w-auto justify-center"
          >
            <Plus className="w-5 h-5" />
            Add Resident
          </button>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Age</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Gender</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Purok</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Contact</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filtered.map(resident => (
                  <tr key={resident.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                      {resident.firstName} {resident.lastName}
                      {resident.indigent && <span className="ml-2 text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">Indigent</span>}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{resident.age}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{resident.gender}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">Purok {resident.purok}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{resident.contact || '—'}</td>
                    <td className="px-6 py-4 text-sm font-medium space-x-2 flex">
                      <button
                        onClick={() => handleEdit(resident)}
                        className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 px-3 py-1 rounded-lg transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(resident.id)}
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
              <p>No residents found</p>
            </div>
          )}
        </div>

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-in fade-in">
            <div className="bg-white rounded-2xl p-6 md:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-in zoom-in duration-300">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">
                {editingId ? 'Edit Resident' : 'Add Resident'}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <input
                  type="text"
                  placeholder="First Name *"
                  value={form.firstName}
                  onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <input
                  type="text"
                  placeholder="Last Name *"
                  value={form.lastName}
                  onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <input
                  type="number"
                  placeholder="Age"
                  value={form.age}
                  onChange={(e) => setForm({ ...form, age: e.target.value })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <select
                  value={form.gender}
                  onChange={(e) => setForm({ ...form, gender: e.target.value })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                >
                  <option>Male</option>
                  <option>Female</option>
                </select>
                <select
                  value={form.civil}
                  onChange={(e) => setForm({ ...form, civil: e.target.value })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                >
                  <option>Single</option>
                  <option>Married</option>
                  <option>Widowed</option>
                  <option>Separated</option>
                </select>
                <select
                  value={form.purok}
                  onChange={(e) => setForm({ ...form, purok: e.target.value })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                >
                  {['1', '2', '3', '4', '5'].map(p => (
                    <option key={p} value={p}>Purok {p}</option>
                  ))}
                </select>
                <input
                  type="tel"
                  placeholder="Contact"
                  value={form.contact}
                  onChange={(e) => setForm({ ...form, contact: e.target.value })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <textarea
                placeholder="Address"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 mb-4"
                rows={2}
              />

              <label className="flex items-center gap-2 mb-6">
                <input
                  type="checkbox"
                  checked={form.indigent}
                  onChange={(e) => setForm({ ...form, indigent: e.target.checked })}
                  className="w-4 h-4 rounded border-gray-300"
                />
                <span className="text-sm font-medium text-gray-700">Mark as Indigent</span>
              </label>

              <div className="flex gap-3">
                <button
                  onClick={handleSave}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
                >
                  {editingId ? 'Update' : 'Add'} Resident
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
