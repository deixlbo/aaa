'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Menu, X, Plus } from 'lucide-react';
import OfficialsSidebar from './components/Sidebar';

export default function ProgramsPage() {
  const [programs, setPrograms] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', description: '' });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const auth = localStorage.getItem('officialsAuth');
    if (!auth) router.push('/officials/login');

    const saved = JSON.parse(localStorage.getItem('programs') || '[]');
    setPrograms(saved);
  }, [router]);

  const handleAdd = () => {
    if (form.name) {
      const newProgram = { id: Date.now(), ...form };
      const updated = [...programs, newProgram];
      setPrograms(updated);
      localStorage.setItem('programs', JSON.stringify(updated));
      setForm({ name: '', description: '' });
      setShowForm(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <OfficialsSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col">
        <div className="bg-white shadow-sm sticky top-0 z-30">
          <div className="flex items-center justify-between px-6 py-4">
            <h2 className="text-2xl font-bold text-blue-900">Community Programs</h2>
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
              Create Program
            </button>

            {showForm && (
              <div className="bg-white rounded-2xl p-6 shadow-sm mb-6 border-l-4 border-blue-600">
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Program Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-600"
                  />
                  <textarea
                    placeholder="Description"
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-600 resize-none"
                  />
                  <div className="flex gap-3">
                    <button
                      onClick={handleAdd}
                      className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all font-medium"
                    >
                      Create
                    </button>
                    <button
                      onClick={() => setShowForm(false)}
                      className="px-6 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all font-medium"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-6">
              {programs.map((prog) => (
                <div key={prog.id} className="bg-white rounded-2xl p-6 shadow-sm border-l-4 border-blue-600">
                  <h3 className="text-xl font-bold text-blue-900 mb-2">{prog.name}</h3>
                  <p className="text-gray-600 text-sm">{prog.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
