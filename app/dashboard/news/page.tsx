'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/app/components/DashboardLayout';
import { Plus, Trash2, Eye } from 'lucide-react';

interface News {
  id: number;
  title: string;
  content: string;
  date: string;
  category: string;
  featured: boolean;
}

export default function NewsPage() {
  const [newsList, setNewsList] = useState<News[]>([
    {
      id: 1,
      title: 'Barangay Health Screening',
      content: 'Free health screening for all residents every Saturday at the Barangay Health Center. Doctors and nurses will be available to check blood pressure, blood sugar, and provide consultation.',
      date: '2024-03-10',
      category: 'Health',
      featured: true,
    }
  ]);
  
  const [showModal, setShowModal] = useState(false);
  const [viewing, setViewing] = useState<News | null>(null);
  const [form, setForm] = useState({
    title: '',
    content: '',
    category: 'Announcement',
    featured: false,
  });

  const handleAdd = () => {
    if (!form.title || !form.content) {
      alert('Title and content are required');
      return;
    }

    setNewsList([...newsList, {
      id: Date.now(),
      ...form,
      date: new Date().toISOString().split('T')[0],
    }]);

    setForm({
      title: '',
      content: '',
      category: 'Announcement',
      featured: false,
    });
    setShowModal(false);
  };

  const handleDelete = (id: number) => {
    if (confirm('Delete this news?')) {
      setNewsList(newsList.filter(n => n.id !== id));
    }
  };

  const handleFeature = (id: number) => {
    setNewsList(newsList.map(n => 
      n.id === id ? { ...n, featured: !n.featured } : n
    ));
  };

  const featured = newsList.filter(n => n.featured);
  const others = newsList.filter(n => !n.featured);

  return (
    <DashboardLayout title="News & Announcements" icon="📰">
      <div className="space-y-6">
        {/* Add Button */}
        <button
          onClick={() => setShowModal(true)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-semibold flex items-center gap-2 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Post News
        </button>

        {/* Featured News */}
        {featured.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900">Featured</h2>
            {featured.map(news => (
              <div key={news.id} className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl shadow-md border-l-4 border-amber-600 overflow-hidden">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <span className="inline-block bg-amber-600 text-white text-xs font-bold px-3 py-1 rounded-full mb-2">Featured</span>
                      <h3 className="text-2xl font-bold text-gray-900">{news.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{new Date(news.date).toLocaleDateString()}</p>
                    </div>
                    <span className="bg-amber-100 text-amber-800 text-xs font-semibold px-3 py-1 rounded-full">{news.category}</span>
                  </div>
                  <p className="text-gray-700 line-clamp-3 mb-4">{news.content}</p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setViewing(news)}
                      className="text-amber-600 hover:text-amber-700 font-medium flex items-center gap-1 text-sm"
                    >
                      <Eye className="w-4 h-4" />
                      Read More
                    </button>
                    <button
                      onClick={() => handleDelete(news.id)}
                      className="text-red-600 hover:text-red-700 font-medium flex items-center gap-1 text-sm ml-auto"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Regular News */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">Latest News</h2>
          {others.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-12 text-center text-gray-500">
              <p>No news yet. Be the first to post!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {others.map(news => (
                <div key={news.id} className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                        news.category === 'Announcement' ? 'bg-blue-100 text-blue-800' :
                        news.category === 'Health' ? 'bg-green-100 text-green-800' :
                        news.category === 'Community' ? 'bg-purple-100 text-purple-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {news.category}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{news.title}</h3>
                    <p className="text-sm text-gray-600 mb-4">{new Date(news.date).toLocaleDateString()}</p>
                    <p className="text-gray-700 line-clamp-3 mb-4">{news.content}</p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setViewing(news)}
                        className="flex-1 text-emerald-600 hover:bg-emerald-50 px-3 py-2 rounded-lg transition-colors font-medium flex items-center justify-center gap-1 text-sm"
                      >
                        <Eye className="w-4 h-4" />
                        Read
                      </button>
                      <button
                        onClick={() => handleFeature(news.id)}
                        className="flex-1 text-amber-600 hover:bg-amber-50 px-3 py-2 rounded-lg transition-colors font-medium text-sm"
                      >
                        📌 Feature
                      </button>
                      <button
                        onClick={() => handleDelete(news.id)}
                        className="text-red-600 hover:bg-red-50 px-3 py-2 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Modal - Add News */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-in fade-in">
            <div className="bg-white rounded-2xl p-6 md:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-in zoom-in duration-300">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">Post News & Announcement</h2>

              <div className="space-y-4 mb-6">
                <input
                  type="text"
                  placeholder="Headline *"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />

                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                >
                  <option>Announcement</option>
                  <option>Health</option>
                  <option>Community</option>
                  <option>Event</option>
                  <option>Education</option>
                  <option>Livelihood</option>
                </select>

                <textarea
                  placeholder="Content *"
                  value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  rows={6}
                />

                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                    className="w-4 h-4 rounded border-gray-300"
                  />
                  <span className="text-sm font-medium text-gray-700">Feature this post</span>
                </label>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleAdd}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
                >
                  Post
                </button>
                <button
                  onClick={() => {
                    setShowModal(false);
                    setForm({
                      title: '',
                      content: '',
                      category: 'Announcement',
                      featured: false,
                    });
                  }}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-lg font-semibold transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal - View News */}
        {viewing && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-in fade-in">
            <div className="bg-white rounded-2xl p-6 md:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-in zoom-in duration-300">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                    viewing.category === 'Announcement' ? 'bg-blue-100 text-blue-800' :
                    viewing.category === 'Health' ? 'bg-green-100 text-green-800' :
                    viewing.category === 'Community' ? 'bg-purple-100 text-purple-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {viewing.category}
                  </span>
                  {viewing.featured && <span className="ml-2 text-xs font-semibold px-3 py-1 rounded-full bg-amber-100 text-amber-800">Featured</span>}
                </div>
              </div>

              <h2 className="text-3xl font-bold mb-2 text-gray-900">{viewing.title}</h2>
              <p className="text-sm text-gray-600 mb-6">{new Date(viewing.date).toLocaleDateString()}</p>

              <div className="prose prose-sm max-w-none mb-6">
                <p className="text-gray-700 whitespace-pre-wrap">{viewing.content}</p>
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
