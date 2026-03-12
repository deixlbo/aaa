import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import { getStorageData } from '../../utils/storage';

const OfficialsDashboardPage = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const auth = localStorage.getItem('auth');
    if (!auth) navigate('/officials/login');

    const data = getStorageData();
    setStats({
      totalResidents: data.residents.length,
      pendingDocuments: data.documents.filter(d => d.status === 'pending').length,
      activeCases: data.blotter.filter(b => b.status !== 'resolved').length,
      activePrograms: data.programs.length,
      totalBusinesses: data.businesses.length,
      totalProjects: data.projects.length,
      completedProjects: data.projects.filter(p => p.status === 'completed').length,
    });
  }, [navigate]);

  const sidebarItems = [
    {
      label: 'MAIN',
      items: [
        { path: '/officials/dashboard', label: 'Dashboard', icon: 'fas fa-chart-pie' },
        { path: '/officials/residents', label: 'Residents', icon: 'fas fa-users' },
        { path: '/officials/documents', label: 'Documents', icon: 'fas fa-file-signature', badge: '3' },
        { path: '/officials/blotter', label: 'Blotter', icon: 'fas fa-gavel', badge: '2' },
        { path: '/officials/programs', label: 'Programs', icon: 'fas fa-hand-holding-heart' },
        { path: '/officials/businesses', label: 'Businesses', icon: 'fas fa-store' },
        { path: '/officials/projects', label: 'Projects', icon: 'fas fa-building' },
        { path: '/officials/news', label: 'News & Updates', icon: 'fas fa-newspaper' },
      ],
    },
    {
      label: 'ACCOUNT',
      items: [
        { path: '/officials/profile', label: 'My Profile', icon: 'fas fa-user' },
      ],
    },
  ];

  if (!stats) return null;

  return (
    <Layout sidebarItems={sidebarItems} userRole="Official" portalPath="/officials">
      <div className="card">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon green">
              <i className="fas fa-users"></i>
            </div>
            <div>
              <div className="stat-val">{stats.totalResidents}</div>
              <div className="stat-lbl">Total Residents</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon amber">
              <i className="fas fa-file-alt"></i>
            </div>
            <div>
              <div className="stat-val">{stats.pendingDocuments}</div>
              <div className="stat-lbl">Pending Documents</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon red">
              <i className="fas fa-gavel"></i>
            </div>
            <div>
              <div className="stat-val">{stats.activeCases}</div>
              <div className="stat-lbl">Active Cases</div>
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

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        <div className="card">
          <div className="card-header">
            <h3><i className="fas fa-tasks"></i> Quick Stats</h3>
          </div>
          <div>
            <div style={{ padding: '0.8rem 0', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between' }}>
              <span>Registered Businesses</span>
              <strong style={{ color: 'var(--primary-dark)' }}>{stats.totalBusinesses}</strong>
            </div>
            <div style={{ padding: '0.8rem 0', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between' }}>
              <span>Total Projects</span>
              <strong style={{ color: 'var(--primary-dark)' }}>{stats.totalProjects}</strong>
            </div>
            <div style={{ padding: '0.8rem 0', display: 'flex', justifyContent: 'space-between' }}>
              <span>Completed Projects</span>
              <strong style={{ color: 'var(--success)' }}>{stats.completedProjects}</strong>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3><i className="fas fa-bell"></i> Pending Actions</h3>
          </div>
          <div>
            <div style={{ padding: '0.8rem', marginBottom: '0.8rem', background: 'var(--primary-lighter)', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              <i className="fas fa-check-circle" style={{ color: 'var(--primary)' }}></i>
              <span style={{ fontSize: '0.85rem' }}>Review {stats.pendingDocuments} pending document requests</span>
            </div>
            <div style={{ padding: '0.8rem', marginBottom: '0.8rem', background: 'var(--primary-lighter)', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              <i className="fas fa-check-circle" style={{ color: 'var(--primary)' }}></i>
              <span style={{ fontSize: '0.85rem' }}>Follow up on {stats.activeCases} active cases</span>
            </div>
            <div style={{ padding: '0.8rem', background: 'var(--primary-lighter)', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              <i className="fas fa-check-circle" style={{ color: 'var(--primary)' }}></i>
              <span style={{ fontSize: '0.85rem' }}>Update community program status</span>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default OfficialsDashboardPage;
