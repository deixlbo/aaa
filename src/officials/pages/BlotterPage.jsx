import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import { getStorageData, updateBlotter } from '../../utils/storage';

const BlotterPage = () => {
  const navigate = useNavigate();
  const [reports, setReports] = useState([]);
  const [filter, setFilter] = useState('All Status');

  useEffect(() => {
    const auth = localStorage.getItem('auth');
    if (!auth) navigate('/officials/login');
    loadReports();
  }, [navigate]);

  const loadReports = () => {
    const data = getStorageData();
    setReports(data.blotter);
  };

  const handleStatusChange = (id, newStatus) => {
    updateBlotter(id, { status: newStatus });
    loadReports();
  };

  const filtered = reports.filter(report => {
    return filter === 'All Status' || report.status === filter;
  });

  const sidebarItems = [
    {
      label: 'MAIN',
      items: [
        { path: '/officials/dashboard', label: 'Dashboard', icon: 'fas fa-chart-pie' },
        { path: '/officials/blotter', label: 'Blotter', icon: 'fas fa-gavel', badge: '2' },
      ],
    },
  ];

  return (
    <Layout sidebarItems={sidebarItems} userRole="Official" portalPath="/officials">
      <div className="card">
        <div className="card-header">
          <h3><i className="fas fa-gavel"></i> Blotter Management</h3>
        </div>

        <div className="filters">
          <select className="filter-sel" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option>All Status</option>
            <option>new</option>
            <option>investigating</option>
            <option>resolved</option>
          </select>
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
              {filtered.map(report => (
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
                    <select 
                      className="btn btn-sm"
                      defaultValue={report.status}
                      onChange={(e) => handleStatusChange(report.id, e.target.value)}
                    >
                      <option value="new">New</option>
                      <option value="investigating">Investigating</option>
                      <option value="resolved">Resolved</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
};

export default BlotterPage;
