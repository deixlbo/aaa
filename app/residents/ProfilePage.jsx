'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import ResidentSidebar from './components/Sidebar';

export default function ProfilePage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profile, setProfile] = useState({ name: '', email: '', purok: '1', contact: '' });
  const [editing, setEditing] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const auth = localStorage.getItem('residentsAuth');
    if (!auth) router.push('/residents/login');

    const saved = JSON.parse(localStorage.getItem('residentsProfile') || '{}');
    if (Object.keys(saved).length > 0) {
      setProfile(saved);
    }
  }, [router]);

  const handleSave = () => {
    localStorage.setItem('residentsProfile', JSON.stringify(profile));
    setEditing(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <ResidentSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col">
        <div className="bg-white shadow-sm sticky top-0 z-30">
          <div className="flex items-center justify-between px-6 py-4">
            <h2 className="text-2xl font-bold text-emerald-900">My Profile</h2>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden text-gray-700"
            >
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-4 md:p-8">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              {/* Avatar Section */}
              <div className="bg-gradient-to-r from-emerald-600 to-teal-600 h-32"></div>

              {/* Profile Content */}
              <div className="p-8 -mt-16 relative z-10">
                <div className="flex items-end gap-4 mb-6">
                  <div className="w-24 h-24 rounded-full bg-emerald-400 border-4 border-white flex items-center justify-center font-bold text-3xl text-emerald-900 shadow-lg">
                    👤
                  </div>
                  <div className="flex-1">
                    {!editing && (
                      <button
                        onClick={() => setEditing(true)}
                        className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all font-medium"
                      >
                        Edit Profile
                      </button>
                    )}
                  </div>
                </div>

                {editing ? (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                      <input
                        type="text"
                        value={profile.name}
                        onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                        className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-emerald-600"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                      <input
                        type="email"
                        value={profile.email}
                        onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                        className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-emerald-600"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Purok</label>
                      <select
                        value={profile.purok}
                        onChange={(e) => setProfile({ ...profile, purok: e.target.value })}
                        className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-emerald-600"
                      >
                        {[1, 2, 3, 4, 5].map((p) => (
                          <option key={p} value={p}>
                            Purok {p}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Contact Number</label>
                      <input
                        type="tel"
                        value={profile.contact}
                        onChange={(e) => setProfile({ ...profile, contact: e.target.value })}
                        className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-emerald-600"
                      />
                    </div>
                    <div className="flex gap-3 mt-6">
                      <button
                        onClick={handleSave}
                        className="flex-1 px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all font-medium"
                      >
                        Save Profile
                      </button>
                      <button
                        onClick={() => setEditing(false)}
                        className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all font-medium"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <p className="text-xs font-semibold text-gray-500 mb-1">FULL NAME</p>
                        <p className="text-lg font-bold text-emerald-900">{profile.name || 'Not set'}</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-gray-500 mb-1">EMAIL</p>
                        <p className="text-lg font-bold text-emerald-900">{profile.email || 'Not set'}</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-gray-500 mb-1">PUROK</p>
                        <p className="text-lg font-bold text-emerald-900">Purok {profile.purok}</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-gray-500 mb-1">CONTACT</p>
                        <p className="text-lg font-bold text-emerald-900">{profile.contact || 'Not set'}</p>
                      </div>
                    </div>

                    {/* Info Cards */}
                    <div className="grid md:grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                      <div className="p-4 bg-emerald-50 rounded-lg">
                        <p className="text-xs text-gray-600 mb-1">Member Since</p>
                        <p className="font-bold text-emerald-900">2025</p>
                      </div>
                      <div className="p-4 bg-blue-50 rounded-lg">
                        <p className="text-xs text-gray-600 mb-1">Account Status</p>
                        <p className="font-bold text-blue-900">Active</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
