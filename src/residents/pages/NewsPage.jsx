import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import { getStorageData } from '../../utils/storage';

const NewsPage = () => {
  const navigate = useNavigate();
  const [news, setNews] = useState([]);

  useEffect(() => {
    const auth = localStorage.getItem('auth');
    if (!auth) navigate('/residents/login');

    const data = getStorageData();
    setNews(data.news);
  }, [navigate]);

  const sidebarItems = [
    {
      label: 'MAIN',
      items: [
        { path: '/residents/dashboard', label: 'Dashboard', icon: 'fas fa-chart-pie' },
        { path: '/residents/news', label: 'News & Updates', icon: 'fas fa-newspaper' },
        { path: '/residents/programs', label: 'Programs', icon: 'fas fa-hand-holding-heart' },
      ],
    },
  ];

  return (
    <Layout sidebarItems={sidebarItems} userRole="Resident" portalPath="/residents">
      <div className="card">
        <div className="card-header">
          <h3><i className="fas fa-newspaper"></i> Latest News & Announcements</h3>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.2rem' }}>
          {news.map(item => (
            <div key={item.id} className="program-card">
              <div style={{ padding: '1rem', borderBottom: '1px solid var(--border)' }}>
                <span style={{ background: 'var(--primary-lighter)', color: 'var(--primary-dark)', padding: '0.2rem 0.7rem', borderRadius: '20px', fontSize: '0.7rem', fontWeight: '600', display: 'inline-block' }}>
                  {item.category}
                </span>
                <h4 style={{ marginTop: '0.6rem', color: 'var(--primary-dark)', fontWeight: '700', fontSize: '1rem' }}>
                  {item.title}
                </h4>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>
                  <i className="fas fa-calendar"></i> {item.date} · <i className="fas fa-user"></i> {item.author}
                </p>
              </div>
              <div className="program-body">
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: '1.6' }}>
                  {item.content}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default NewsPage;
