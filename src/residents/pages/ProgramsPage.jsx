import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import { getStorageData } from '../../utils/storage';

const ProgramsPage = () => {
  const navigate = useNavigate();
  const [programs, setPrograms] = useState([]);

  useEffect(() => {
    const auth = localStorage.getItem('auth');
    if (!auth) navigate('/residents/login');

    const data = getStorageData();
    setPrograms(data.programs);
  }, [navigate]);

  const sidebarItems = [
    {
      label: 'MAIN',
      items: [
        { path: '/residents/dashboard', label: 'Dashboard', icon: 'fas fa-chart-pie' },
        { path: '/residents/programs', label: 'Programs', icon: 'fas fa-hand-holding-heart' },
        { path: '/residents/news', label: 'News & Updates', icon: 'fas fa-newspaper' },
      ],
    },
  ];

  return (
    <Layout sidebarItems={sidebarItems} userRole="Resident" portalPath="/residents">
      <div className="card">
        <div className="card-header">
          <h3><i className="fas fa-hand-holding-heart"></i> Community Programs</h3>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.2rem' }}>
          {programs.map(prog => (
            <div key={prog.id} className="program-card">
              <div className="program-body">
                <h4 style={{ color: 'var(--primary-dark)', fontWeight: '700', fontSize: '1rem', marginBottom: '0.8rem' }}>
                  {prog.name}
                </h4>
                <div className="program-item">
                  <i className="fas fa-check-circle"></i>
                  <span>{prog.benefits?.[0]}</span>
                </div>
                <div className="program-item">
                  <i className="fas fa-check-circle"></i>
                  <span>{prog.benefits?.[1]}</span>
                </div>
                <div className="program-item">
                  <i className="fas fa-check-circle"></i>
                  <span>{prog.benefits?.[2]}</span>
                </div>
                <button className="btn btn-outline" style={{ marginTop: '1rem', width: '100%' }}>
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default ProgramsPage;
