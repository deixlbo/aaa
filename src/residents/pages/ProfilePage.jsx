import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';

const ProfilePage = () => {
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: 'Juan Dela Cruz',
    age: 35,
    gender: 'Male',
    purok: 'Purok 1',
    contact: '0912-345-6789',
    regDate: '2023-01-15',
    indigent: false,
  });

  useEffect(() => {
    const auth = localStorage.getItem('auth');
    if (!auth) navigate('/residents/login');
  }, [navigate]);

  const handleSave = () => {
    setEditing(false);
  };

  const sidebarItems = [
    {
      label: 'MAIN',
      items: [
        { path: '/residents/dashboard', label: 'Dashboard', icon: 'fas fa-chart-pie' },
      ],
    },
    {
      label: 'ACCOUNT',
      items: [
        { path: '/residents/profile', label: 'My Profile', icon: 'fas fa-user' },
      ],
    },
  ];

  return (
    <Layout sidebarItems={sidebarItems} userRole="Resident" portalPath="/residents">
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
              <h4 style={{ color: 'var(--primary-dark)', fontWeight: '700', marginBottom: '1rem' }}>Personal Information</h4>
              <div style={{ marginBottom: '1rem' }}>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: '600', marginBottom: '0.3rem' }}>Full Name</p>
                <p style={{ color: 'var(--text-dark)', fontWeight: '600' }}>{formData.name}</p>
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: '600', marginBottom: '0.3rem' }}>Age</p>
                <p style={{ color: 'var(--text-dark)', fontWeight: '600' }}>{formData.age} years old</p>
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: '600', marginBottom: '0.3rem' }}>Gender</p>
                <p style={{ color: 'var(--text-dark)', fontWeight: '600' }}>{formData.gender}</p>
              </div>
            </div>

            <div>
              <h4 style={{ color: 'var(--primary-dark)', fontWeight: '700', marginBottom: '1rem' }}>Contact & Status</h4>
              <div style={{ marginBottom: '1rem' }}>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: '600', marginBottom: '0.3rem' }}>Purok</p>
                <p style={{ color: 'var(--text-dark)', fontWeight: '600' }}>{formData.purok}</p>
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: '600', marginBottom: '0.3rem' }}>Contact Number</p>
                <p style={{ color: 'var(--text-dark)', fontWeight: '600' }}>{formData.contact}</p>
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: '600', marginBottom: '0.3rem' }}>Registration Date</p>
                <p style={{ color: 'var(--text-dark)', fontWeight: '600' }}>{formData.regDate}</p>
              </div>
            </div>
          </div>

          <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border)' }}>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: '600', marginBottom: '0.5rem' }}>Classification</p>
            <span className={`badge ${formData.indigent ? 'approved' : 'processing'}`}>
              {formData.indigent ? 'Indigent Resident' : 'Non-Indigent Resident'}
            </span>
          </div>
        </div>
      ) : (
        <div className="card">
          <div className="card-header">
            <h3><i className="fas fa-user"></i> Edit Profile</h3>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); handleSave(); }}>
            <div className="form-grid">
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Age</label>
                <input
                  type="number"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Gender</label>
                <select value={formData.gender} onChange={(e) => setFormData({ ...formData, gender: e.target.value })}>
                  <option>Male</option>
                  <option>Female</option>
                </select>
              </div>
              <div className="form-group">
                <label>Purok</label>
                <select value={formData.purok} onChange={(e) => setFormData({ ...formData, purok: e.target.value })}>
                  <option>Purok 1</option>
                  <option>Purok 2</option>
                  <option>Purok 3</option>
                  <option>Purok 4</option>
                </select>
              </div>
              <div className="form-group">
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
