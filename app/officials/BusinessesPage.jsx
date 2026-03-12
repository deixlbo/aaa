'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Menu, X, Plus, Trash2 } from 'lucide-react';
import OfficialsSidebar from './components/Sidebar';

export default function BusinessesPage() {
  const [businesses, setBusinesses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ owner: '', business: '', type: '' });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const auth = localStorage.getItem('officialsAuth');
    if (!auth) router.push('/officials/login');

    const saved = JSON.parse(localStorage.getItem('businesses') || '[]');
    setBusinesses(saved);
  }, [router]);

  const handleAdd = () => {
    if (form.owner && form.business) {
      const newBiz = { id: Date.now(), ...form, registered: new Date().toISOString().split('T')[0] };
      const updated = [...businesses, newBiz];
      setBusinesses(updated);
      localStorage.setItem('businesses', JSON.stringify(updated));
      setForm({ owner: '', business: '', type: '' });
      setShowForm(false);
    }
  };

  const handleDelete = (id) => {
    const updated = businesses.filter(b => b.id !== id);
    setBusinesses(updated);
    localStorage.setItem('businesses', JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <OfficialsSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col">
        <div className="bg-white shadow-sm sticky top-0 z-30">
          <div className="flex items-center justify-between px-6 py-4">
            <h2 className="text-2xl font-bold text-blue-900">Business Registry</h2>
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="md:hidden text-gray-700">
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
              Register Business
            </button>

            {showForm && (
              <div className="bg-white rounded-2xl p-6 shadow-sm mb-6 border-l-4 border-blue-600">
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Owner Name"
                    value={form.owner}
                    onChange={(e) => setForm({ ...form, owner: e.target.value })}
                    className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-600"
                  />
                  <input
                    type="text"
                    placeholder="Business Name"
                    value={form.business}
                    onChange={(e) => setForm({ ...form, business: e.target.value })}
                    className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-600"
                  />
                  <input
                    type="text"
                    placeholder="Business Type"
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-600"
                  />
                </div>
                <div className="flex gap-3 mt-4">
                  <button
                    onClick={handleAdd}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all font-medium"
                  >
                    Register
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
                      <th className="px-6 py-3 text-left text-sm font-bold text-gray-900">Owner</th>
                      <th className="px-6 py-3 text-left text-sm font-bold text-gray-900">Business</th>
                      <th className="px-6 py-3 text-left text-sm font-bold text-gray-900">Type</th>
                      <th className="px-6 py-3 text-left text-sm font-bold text-gray-900">Registered</th>
                      <th className="px-6 py-3 text-left text-sm font-bold text-gray-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {businesses.map((biz) => (
                      <tr key={biz.id} className="border-b hover:bg-gray-50 transition">
                        <td className="px-6 py-4">{biz.owner}</td>
                        <td className="px-6 py-4">{biz.business}</td>
                        <td className="px-6 py-4">{biz.type}</td>
                        <td className="px-6 py-4">{biz.registered}</td>
                        <td className="px-6 py-4">
                          <button onClick={() => handleDelete(biz.id)} className="text-red-600 hover:text-red-700">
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
