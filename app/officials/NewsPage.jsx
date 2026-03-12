'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Menu, X, Plus, Trash2 } from 'lucide-react';
import OfficialsSidebar from './components/Sidebar';

export default function NewsPage() {
  const [news, setNews] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', content: '', category: 'General' });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const auth = localStorage.getItem('officialsAuth');
    if (!auth) router.push('/officials/login');

    const saved = JSON.parse(localStorage.getItem('newsArticles') || '[]');
    setNews(saved);
  }, [router]);

  const handleAdd = () => {
    if (form.title && form.content) {
      const newArticle = { id: Date.now(), ...form, date: new Date().toISOString().split('T')[0] };
      const updated = [...news, newArticle];
      setNews(updated);
      localStorage.setItem('newsArticles', JSON.stringify(updated));
      setForm({ title: '', content: '', category: 'General' });
      setShowForm(false);
    }
  };

  const handleDelete = (id) => {
    const updated = news.filter(n => n.id !== id);
    setNews(updated);
    localStorage.setItem('newsArticles', JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <OfficialsSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col">
        <div className="bg-white shadow-sm sticky top-0 z-30">
          <div className="flex items-center justify-between px-6 py-4">
            <h2 className="text-2xl font-bold text-blue-900">News & Announcements</h2>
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
              Post News
            </button>

            {showForm && (
              <div className="bg-white rounded-2xl p-6 shadow-sm mb-6 border-l-4 border-blue-600">
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Title"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-600"
                  />
                  <textarea
                    placeholder="Content"
                    value={form.content}
                    onChange={(e) => setForm({ ...form, content: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-600 resize-none"
                  />
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-600"
                  >
                    <option>General</option>
                    <option>Event</option>
                    <option>Health</option>
                    <option>Infrastructure</option>
                  </select>
                  <div className="flex gap-3">
                    <button
                      onClick={handleAdd}
                      className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all font-medium"
                    >
                      Post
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

            <div className="space-y-4">
              {news.map((article) => (
                <div key={article.id} className="bg-white rounded-2xl p-6 shadow-sm border-t-4 border-blue-600">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-blue-900 mb-2">{article.title}</h3>
                      <p className="text-gray-600 mb-3">{article.content}</p>
                      <div className="flex gap-4 text-sm text-gray-400">
                        <span>{article.date}</span>
                        <span className="px-3 py-1 bg-blue-100 text-blue-900 rounded-full text-xs">{article.category}</span>
                      </div>
                    </div>
                    <button onClick={() => handleDelete(article.id)} className="text-red-600 hover:text-red-700">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
