import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';

const ProfilePage = () => {
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: 'Barangay Captain',
    position: 'Captain',
    office: 'Barangay Santiago',
    contact: '0912-345-6789',
  });

  useEffect(() => {
    const auth = localStorage.getItem('auth');
    if (!auth) navigate('/officials/login');
  }, [navigate]);

  const handleSave = () => {
    setEditing(false);
  };

  const sidebarItems = [
    {
      label: 'MAIN',
      items: [
        { path: '/officials/dashboard', label: 'Dashboard', icon: 'fas fa-chart-pie' },
      ],
    },
    {
      label: 'ACCOUNT',
      items: [
        { path: '/officials/profile', label: 'My Profile', icon: 'fas fa-user' },
      ],
    },
  ];

  return (
    <Layout sidebarItems={sidebarItems} userRole="Official" portalPath="/officials">
      {!editing ? (
        <div className="card">
          <div className="card-header">
            <h3><i className="fas fa-user"></i> My Profile</h3>
            <button className="btn" onClick={() => setEditing(true)}>
              <i className="fas fa-edit"></i> Edit Profile
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            <div>
              <h4 style={{ color: 'var(--primary-dark)', fontWeight: '700', marginBottom: '1rem' }}>Official Information</h4>
              <div style={{ marginBottom: '1rem' }}>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: '600', marginBottom: '0.3rem' }}>Full Name</p>
                <p style={{ color: 'var(--text-dark)', fontWeight: '600' }}>{formData.name}</p>
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: '600', marginBottom: '0.3rem' }}>Position</p>
                <p style={{ color: 'var(--text-dark)', fontWeight: '600' }}>{formData.position}</p>
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: '600', marginBottom: '0.3rem' }}>Office</p>
                <p style={{ color: 'var(--text-dark)', fontWeight: '600' }}>{formData.office}</p>
              </div>
            </div>

            <div>
              <h4 style={{ color: 'var(--primary-dark)', fontWeight: '700', marginBottom: '1rem' }}>Contact Information</h4>
              <div style={{ marginBottom: '1rem' }}>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: '600', marginBottom: '0.3rem' }}>Contact Number</p>
                <p style={{ color: 'var(--text-dark)', fontWeight: '600' }}>{formData.contact}</p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="card">
          <div className="card-header">
            <h3><i className="fas fa-user"></i> Edit Profile</h3>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); handleSave(); }}>
            <div className="form-grid">
              <div className="form-group full">
                <label>Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Position</label>
                <input
                  type="text"
                  value={formData.position}
                  onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Office</label>
                <input
                  type="text"
                  value={formData.office}
                  onChange={(e) => setFormData({ ...formData, office: e.target.value })}
                />
              </div>
              <div className="form-group full">
                <label>Contact Number</label>
                <input
                  type="tel"
                  value={formData.contact}
                  onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                />
              </div>
            </div>

            <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.8rem' }}>
              <button type="submit" className="btn">Save Changes</button>
              <button type="button" className="btn btn-outline" onClick={() => setEditing(false)}>Cancel</button>
            </div>
          </form>
        </div>
      )}
    </Layout>
  );
};

export default ProfilePage;
