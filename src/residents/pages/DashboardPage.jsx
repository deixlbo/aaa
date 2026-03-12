import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import { getStorageData } from '../../utils/storage';

const ResidentDashboardPage = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const auth = localStorage.getItem('auth');
    if (!auth) navigate('/residents/login');

    const data = getStorageData();
    setStats({
      pendingDocs: data.documents.filter(d => d.status === 'pending').length,
      activeCases: data.blotter.filter(b => b.status !== 'resolved').length,
      businessesNear: data.businesses.length,
      activePrograms: data.programs.length,
    });
  }, [navigate]);

  const sidebarItems = [
    {
      label: 'MAIN',
      items: [
        { path: '/residents/dashboard', label: 'Dashboard', icon: 'fas fa-chart-pie' },
        { path: '/residents/map', label: 'Barangay Map', icon: 'fas fa-map-marked-alt', badge: 'LIVE' },
        { path: '/residents/documents', label: 'Documents', icon: 'fas fa-file-signature', badge: '2' },
        { path: '/residents/blotter', label: 'Blotter', icon: 'fas fa-gavel', badge: '2' },
        { path: '/residents/news', label: 'News & Updates', icon: 'fas fa-newspaper' },
        { path: '/residents/programs', label: 'Programs', icon: 'fas fa-hand-holding-heart' },
        { path: '/residents/projects', label: 'Projects', icon: 'fas fa-hard-hat' },
      ],
    },
    {
      label: 'ACCOUNT',
      items: [
        { path: '/residents/profile', label: 'My Profile', icon: 'fas fa-user' },
      ],
    },
  ];

  if (!stats) return null;

  return (
    <Layout sidebarItems={sidebarItems} userRole="Resident" portalPath="/residents">
      <div className="card">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon green">
              <i className="fas fa-file-alt"></i>
            </div>
            <div>
              <div className="stat-val">{stats.pendingDocs}</div>
              <div className="stat-lbl">Pending Documents</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon amber">
              <i className="fas fa-hammer"></i>
            </div>
            <div>
              <div className="stat-val">{stats.activeCases}</div>
              <div className="stat-lbl">Active Cases</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon red">
              <i className="fas fa-store"></i>
            </div>
            <div>
              <div className="stat-val">{stats.businessesNear}</div>
              <div className="stat-lbl">Businesses Near You</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue">
              <i className="fas fa-heart"></i>
            </div>
            <div>
              <div className="stat-val">{stats.activePrograms}</div>
              <div className="stat-lbl">Active Programs</div>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3><i className="fas fa-map"></i> Quick Map View</h3>
          <button className="btn btn-outline">View Full Map</button>
        </div>
        <div style={{ height: '520px', background: '#e8f3e9', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#666', fontSize: '1.1rem' }}>
          Interactive Map Loading...
        </div>
      </div>
    </Layout>
  );
};

export default ResidentDashboardPage;
