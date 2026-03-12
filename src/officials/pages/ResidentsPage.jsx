import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import { getStorageData, addResident, updateResident, deleteResident } from '../../utils/storage';

const ResidentsPage = () => {
  const navigate = useNavigate();
  const [residents, setResidents] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState('All Status');
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({ name: '', age: '', gender: 'Male', purok: 'Purok 1', contact: '', indigent: false });

  useEffect(() => {
    const auth = localStorage.getItem('auth');
    if (!auth) navigate('/officials/login');
    loadResidents();
  }, [navigate]);

  const loadResidents = () => {
    const data = getStorageData();
    setResidents(data.residents);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.contact) {
      addResident({ ...formData, regDate: new Date().toISOString().split('T')[0], status: 'Active' });
      setFormData({ name: '', age: '', gender: 'Male', purok: 'Purok 1', contact: '', indigent: false });
      setShowModal(false);
      loadResidents();
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this resident?')) {
      deleteResident(id);
      loadResidents();
    }
  };

  const filtered = residents.filter(res => {
    const matchStatus = filter === 'All Status' || (filter === 'indigent' ? res.indigent : !res.indigent);
    const matchSearch = res.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchStatus && matchSearch;
  });

  const sidebarItems = [
    {
      label: 'MAIN',
      items: [
        { path: '/officials/dashboard', label: 'Dashboard', icon: 'fas fa-chart-pie' },
        { path: '/officials/residents', label: 'Residents', icon: 'fas fa-users' },
        { path: '/officials/documents', label: 'Documents', icon: 'fas fa-file-signature', badge: '3' },
      ],
    },
  ];

  return (
    <Layout sidebarItems={sidebarItems} userRole="Official" portalPath="/officials">
      <div className="card">
        <div className="card-header">
          <h3><i className="fas fa-users"></i> Residents Management</h3>
          <button className="btn" onClick={() => setShowModal(true)}>
            <i className="fas fa-plus"></i> Add Resident
          </button>
        </div>

        <div className="filters">
          <input
            type="text"
            className="search-box"
            placeholder="Search residents..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select className="filter-sel" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option>All Status</option>
            <option value="indigent">Indigent</option>
            <option value="non-indigent">Non-Indigent</option>
          </select>
        </div>

        <div className="tbl-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Age</th>
                <th>Gender</th>
                <th>Purok</th>
                <th>Contact</th>
                <th>Classification</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(resident => (
                <tr key={resident.id}>
                  <td><strong>{resident.name}</strong></td>
                  <td>{resident.age}</td>
                  <td>{resident.gender}</td>
                  <td>{resident.purok}</td>
                  <td>{resident.contact}</td>
                  <td>
                    <span className={`badge ${resident.indigent ? 'approved' : 'processing'}`}>
                      {resident.indigent ? 'Indigent' : 'Non-Indigent'}
                    </span>
                  </td>
                  <td>
                    <div className="act-btns">
                      <button 
                        className="btn btn-sm btn-outline"
                        onClick={() => handleDelete(resident.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal open">
          <div className="modal-box md">
            <div className="modal-header">
              <h3>Register New Resident</h3>
              <button className="close-btn" onClick={() => setShowModal(false)}>
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="modal-body">
              <form onSubmit={handleSubmit}>
                <div className="form-grid">
                  <div className="form-group full">
                    <label>Full Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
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
                  <div className="form-group full">
                    <label>Contact Number</label>
                    <input
                      type="tel"
                      value={formData.contact}
                      onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group full" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                    <input
                      type="checkbox"
                      checked={formData.indigent}
                      onChange={(e) => setFormData({ ...formData, indigent: e.target.checked })}
                    />
                    <label style={{ marginBottom: 0 }}>Mark as Indigent Resident</label>
                  </div>
                </div>
                <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.8rem' }}>
                  <button type="submit" className="btn">Add Resident</button>
                  <button type="button" className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default ResidentsPage;
