import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/layout.css';

export function Layout({ children, sidebarItems, userRole, portalPath }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('auth');
    navigate('/');
  };

  const handleNavClick = (path) => {
    navigate(path);
    setSidebarOpen(false);
  };

  return (
    <div>
      <aside className={`sidebar ${sidebarOpen ? 'open' : 'collapsed'}`}>
        <div className="sidebar-header">
          <div className="logo-section">
            <div className="logo-img">BS</div>
            <div>
              <div className="site-name">Brgy. Santiago</div>
              <div className="site-sub">San Antonio, Zambales</div>
            </div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {sidebarItems.map((group) => (
            <div key={group.label}>
              <div className="nav-group-label">{group.label}</div>
              {group.items.map((item) => (
                <div key={item.path} className="nav-item">
                  <button
                    className="nav-link"
                    onClick={() => handleNavClick(item.path)}
                  >
                    <i className={item.icon}></i>
                    <span>{item.label}</span>
                    {item.badge && <span className="nav-badge">{item.badge}</span>}
                  </button>
                </div>
              ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-foot">
          <div className="user-box">
            <div className="user-ava">JD</div>
            <div>
              <div className="user-name">Juan Dela Cruz</div>
              <div className="user-role">{userRole}</div>
            </div>
          </div>
        </div>
      </aside>

      <header className="main-header">
        <div className="h-left">
          <button className="menu-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <i className="fas fa-bars"></i>
          </button>
          <h1 className="page-title">
            <i className="fas fa-chart-pie"></i>
            Dashboard
          </h1>
        </div>

        <div className="h-right">
          <span className="hdr-badge">
            <i className="fas fa-map-pin"></i>
            San Antonio, Zambales
          </span>
          <button className="notif-btn">
            <i className="fas fa-bell"></i>
            <span className="notif-dot">1</span>
          </button>
          <button className="notif-btn" onClick={handleLogout}>
            <i className="fas fa-sign-out-alt"></i>
          </button>
        </div>
      </header>

      <main className="main">
        <div className="page-container">{children}</div>
      </main>
    </div>
  );
}

export default Layout;
