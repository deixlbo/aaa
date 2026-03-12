import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import { getStorageData } from '../../utils/storage';

const BusinessesPage = () => {
  const navigate = useNavigate();
  const [businesses, setBusinesses] = useState([]);

  useEffect(() => {
    const auth = localStorage.getItem('auth');
    if (!auth) navigate('/officials/login');

    const data = getStorageData();
    setBusinesses(data.businesses);
  }, [navigate]);

  const sidebarItems = [
    {
      label: 'MAIN',
      items: [
        { path: '/officials/dashboard', label: 'Dashboard', icon: 'fas fa-chart-pie' },
        { path: '/officials/businesses', label: 'Businesses', icon: 'fas fa-store' },
      ],
    },
  ];

  return (
    <Layout sidebarItems={sidebarItems} userRole="Official" portalPath="/officials">
      <div className="card">
        <div className="card-header">
          <h3><i className="fas fa-store"></i> Business Permits & Licenses</h3>
        </div>

        <div className="tbl-wrap">
          <table>
            <thead>
              <tr>
                <th>Business Name</th>
                <th>Owner</th>
                <th>Location</th>
                <th>Permit Status</th>
                <th>Expiry Date</th>
              </tr>
            </thead>
            <tbody>
              {businesses.map(business => (
                <tr key={business.id}>
                  <td><strong>{business.name}</strong></td>
                  <td>{business.owner}</td>
                  <td>{business.location}</td>
                  <td>
                    <span className="badge active">{business.permit}</span>
                  </td>
                  <td>{business.expiry}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
};

export default BusinessesPage;
