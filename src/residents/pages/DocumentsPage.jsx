import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import { getStorageData, updateDocument, deleteDocument } from '../../utils/storage';

const DocumentsPage = () => {
  const navigate = useNavigate();
  const [documents, setDocuments] = useState([]);
  const [filter, setFilter] = useState('All Status');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const auth = localStorage.getItem('auth');
    if (!auth) navigate('/residents/login');
    loadDocuments();
  }, [navigate]);

  const loadDocuments = () => {
    const data = getStorageData();
    setDocuments(data.documents);
  };

  const handleStatusChange = (id, newStatus) => {
    updateDocument(id, { status: newStatus });
    loadDocuments();
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this document request?')) {
      deleteDocument(id);
      loadDocuments();
    }
  };

  const filtered = documents.filter(doc => {
    const matchStatus = filter === 'All Status' || doc.status === filter;
    const matchSearch = doc.type.toLowerCase().includes(searchTerm.toLowerCase());
    return matchStatus && matchSearch;
  });

  const sidebarItems = [
    {
      label: 'MAIN',
      items: [
        { path: '/residents/dashboard', label: 'Dashboard', icon: 'fas fa-chart-pie' },
        { path: '/residents/documents', label: 'Documents', icon: 'fas fa-file-signature', badge: '2' },
        { path: '/residents/blotter', label: 'Blotter', icon: 'fas fa-gavel', badge: '2' },
        { path: '/residents/news', label: 'News & Updates', icon: 'fas fa-newspaper' },
        { path: '/residents/programs', label: 'Programs', icon: 'fas fa-hand-holding-heart' },
      ],
    },
  ];

  return (
    <Layout sidebarItems={sidebarItems} userRole="Resident" portalPath="/residents">
      <div className="card">
        <div className="card-header">
          <h3><i className="fas fa-file-alt"></i> Available Documents</h3>
        </div>

        <div className="filters">
          <input
            type="text"
            className="search-box"
            placeholder="Search documents..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select className="filter-sel" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option>All Status</option>
            <option>pending</option>
            <option>approved</option>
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
                      <button 
                        className="btn btn-sm"
                        onClick={() => handleStatusChange(doc.id, doc.status === 'pending' ? 'approved' : 'pending')}
                      >
                        {doc.status === 'pending' ? 'Approve' : 'Revert'}
                      </button>
                      <button 
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(doc.id)}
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
    </Layout>
  );
};

export default DocumentsPage;
