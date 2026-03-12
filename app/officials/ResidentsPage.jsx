'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Menu, X, Plus, Trash2 } from 'lucide-react';
import OfficialsSidebar from './components/Sidebar';

const PUROKS = ['1', '2', '3', '4', '5'];

export default function ResidentsPage() {
  const [residents, setResidents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ firstName: '', lastName: '', purok: '1', contact: '', age: '' });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const auth = localStorage.getItem('officialsAuth');
    if (!auth) router.push('/officials/login');

    const saved = JSON.parse(localStorage.getItem('officialResidents') || '[]');
    setResidents(saved);
  }, [router]);

  const handleAdd = () => {
    if (form.firstName && form.lastName) {
      const newResident = {
        id: Date.now(),
        ...form,
        regDate: new Date().toISOString().split('T')[0],
      };
      const updated = [...residents, newResident];
      setResidents(updated);
      localStorage.setItem('officialResidents', JSON.stringify(updated));
      setForm({ firstName: '', lastName: '', purok: '1', contact: '', age: '' });
      setShowForm(false);
    }
  };

  const handleDelete = (id) => {
    const updated = residents.filter(r => r.id !== id);
    setResidents(updated);
    localStorage.setItem('officialResidents', JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <OfficialsSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col">
        <div className="bg-white shadow-sm sticky top-0 z-30">
          <div className="flex items-center justify-between px-6 py-4">
            <h2 className="text-2xl font-bold text-blue-900">Manage Residents</h2>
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
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all font-medium mb-6"
            >
              <Plus className="w-5 h-5" />
              Add Resident
            </button>

            {showForm && (
              <div className="bg-white rounded-2xl p-6 shadow-sm mb-6 border-l-4 border-blue-600">
                <h3 className="font-bold text-blue-900 mb-4">Add New Resident</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="First Name"
                    value={form.firstName}
                    onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                    className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-600"
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    value={form.lastName}
                    onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                    className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-600"
                  />
                  <input
                    type="number"
                    placeholder="Age"
                    value={form.age}
                    onChange={(e) => setForm({ ...form, age: e.target.value })}
                    className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-600"
                  />
                  <select
                    value={form.purok}
                    onChange={(e) => setForm({ ...form, purok: e.target.value })}
                    className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-600"
                  >
                    {PUROKS.map((p) => (
                      <option key={p} value={p}>
                        Purok {p}
                      </option>
                    ))}
                  </select>
                  <input
                    type="tel"
                    placeholder="Contact"
                    value={form.contact}
                    onChange={(e) => setForm({ ...form, contact: e.target.value })}
                    className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-600"
                  />
                </div>
                <div className="flex gap-3 mt-4">
                  <button
                    onClick={handleAdd}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all font-medium"
                  >
                    Add Resident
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

            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-100 border-b">
                    <tr>
                      <th className="px-6 py-3 text-left text-sm font-bold text-gray-900">Name</th>
                      <th className="px-6 py-3 text-left text-sm font-bold text-gray-900">Age</th>
                      <th className="px-6 py-3 text-left text-sm font-bold text-gray-900">Purok</th>
                      <th className="px-6 py-3 text-left text-sm font-bold text-gray-900">Contact</th>
                      <th className="px-6 py-3 text-left text-sm font-bold text-gray-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {residents.map((resident) => (
                      <tr key={resident.id} className="border-b hover:bg-gray-50 transition">
                        <td className="px-6 py-4">{resident.firstName} {resident.lastName}</td>
                        <td className="px-6 py-4">{resident.age || '—'}</td>
                        <td className="px-6 py-4">Purok {resident.purok}</td>
                        <td className="px-6 py-4">{resident.contact || '—'}</td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => handleDelete(resident.id)}
                            className="text-red-600 hover:text-red-700 transition-all"
                          >
                            <Trash2 className="w-5 h-5" />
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
