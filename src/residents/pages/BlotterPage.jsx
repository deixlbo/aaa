import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import { getStorageData, addBlotter, updateBlotter, deleteBlotter } from '../../utils/storage';

const BlotterPage = () => {
  const navigate = useNavigate();
  const [reports, setReports] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ type: '', date: '', location: '', priority: 'Medium', status: 'new' });

  useEffect(() => {
    const auth = localStorage.getItem('auth');
    if (!auth) navigate('/residents/login');
    loadReports();
  }, [navigate]);

  const loadReports = () => {
    const data = getStorageData();
    setReports(data.blotter);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.type && formData.location) {
      addBlotter(formData);
      setFormData({ type: '', date: '', location: '', priority: 'Medium', status: 'new' });
      setShowModal(false);
      loadReports();
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this report?')) {
      deleteBlotter(id);
      loadReports();
    }
  };

  const sidebarItems = [
    {
      label: 'MAIN',
      items: [
        { path: '/residents/dashboard', label: 'Dashboard', icon: 'fas fa-chart-pie' },
        { path: '/residents/blotter', label: 'Blotter', icon: 'fas fa-gavel', badge: '2' },
        { path: '/residents/documents', label: 'Documents', icon: 'fas fa-file-signature' },
      ],
    },
  ];

  return (
    <Layout sidebarItems={sidebarItems} userRole="Resident" portalPath="/residents">
      <div className="card">
        <div className="card-header">
          <h3><i className="fas fa-gavel"></i> Blotter / Incident Reports</h3>
          <button className="btn" onClick={() => setShowModal(true)}>
            <i className="fas fa-plus"></i> File New Report
          </button>
        </div>

        <div className="tbl-wrap">
          <table>
            <thead>
              <tr>
                <th>Case ID</th>
                <th>Type</th>
                <th>Date</th>
                <th>Location</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reports.map(report => (
                <tr key={report.id}>
                  <td><strong>{report.id}</strong></td>
                  <td>{report.type}</td>
                  <td>{report.date}</td>
                  <td>{report.location}</td>
                  <td>
                    <span className={`badge ${report.priority.toLowerCase()}`}>{report.priority}</span>
                  </td>
                  <td>
                    <span className={`badge ${report.status}`}>{report.status}</span>
                  </td>
                  <td>
                    <div className="act-btns">
                      <button className="btn btn-sm btn-outline">View</button>
                      <button 
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(report.id)}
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
              <h3>File New Blotter Report</h3>
              <button className="close-btn" onClick={() => setShowModal(false)}>
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="modal-body">
              <form onSubmit={handleSubmit}>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Incident Type</label>
                    <input
                      type="text"
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      placeholder="e.g., Noise Complaint"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Date</label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Location</label>
                    <select
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      required
                    >
                      <option>Select Location</option>
                      <option>Purok 1</option>
                      <option>Purok 2</option>
                      <option>Purok 3</option>
                      <option>Purok 4</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Priority</label>
                    <select
                      value={formData.priority}
                      onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                    >
                      <option>Low</option>
                      <option>Medium</option>
                      <option>High</option>
                    </select>
                  </div>
                </div>
                <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.8rem' }}>
                  <button type="submit" className="btn">Submit Report</button>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default BlotterPage;
