import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import { getStorageData, updateDocument } from '../../utils/storage';

const DocumentsPage = () => {
  const navigate = useNavigate();
  const [documents, setDocuments] = useState([]);
  const [filter, setFilter] = useState('All Status');

  useEffect(() => {
    const auth = localStorage.getItem('auth');
    if (!auth) navigate('/officials/login');
    loadDocuments();
  }, [navigate]);

  const loadDocuments = () => {
    const data = getStorageData();
    setDocuments(data.documents);
  };

  const handleApprove = (id) => {
    updateDocument(id, { status: 'approved' });
    loadDocuments();
  };

  const handleReject = (id) => {
    updateDocument(id, { status: 'rejected' });
    loadDocuments();
  };

  const filtered = documents.filter(doc => {
    return filter === 'All Status' || doc.status === filter;
  });

  const sidebarItems = [
    {
      label: 'MAIN',
      items: [
        { path: '/officials/dashboard', label: 'Dashboard', icon: 'fas fa-chart-pie' },
        { path: '/officials/documents', label: 'Documents', icon: 'fas fa-file-signature', badge: '3' },
        { path: '/officials/residents', label: 'Residents', icon: 'fas fa-users' },
      ],
    },
  ];

  return (
    <Layout sidebarItems={sidebarItems} userRole="Official" portalPath="/officials">
      <div className="card">
        <div className="card-header">
          <h3><i className="fas fa-file-alt"></i> Document Processing</h3>
        </div>

        <div className="filters">
          <select className="filter-sel" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option>All Status</option>
            <option>pending</option>
            <option>approved</option>
            <option>rejected</option>
          </select>
        </div>

        <div className="tbl-wrap">
          <table>
            <thead>
              <tr>
                <th>Document Type</th>
                <th>Requestor</th>
                <th>Purpose</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(doc => (
                <tr key={doc.id}>
                  <td><strong>{doc.type}</strong></td>
                  <td>{doc.requestor}</td>
                  <td>{doc.purpose}</td>
                  <td>{doc.date}</td>
                  <td>
                    <span className={`badge ${doc.status}`}>{doc.status}</span>
                  </td>
                  <td>
                    <div className="act-btns">
                      {doc.status === 'pending' && (
                        <>
                          <button 
                            className="btn btn-sm btn-success"
                            onClick={() => handleApprove(doc.id)}
                          >
                            <i className="fas fa-check"></i> Approve
                          </button>
                          <button 
                            className="btn btn-sm btn-danger"
                            onClick={() => handleReject(doc.id)}
                          >
                            <i className="fas fa-times"></i> Reject
                          </button>
                        </>
                      )}
                      {doc.status !== 'pending' && (
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Processed</span>
                      )}
                    </div>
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

export default DocumentsPage;
