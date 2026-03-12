import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ResidentPortal from './residents/ResidentPortal';
import ResidentIndexPage from './residents/pages/IndexPage';
import ResidentLoginPage from './residents/pages/LoginPage';
import ResidentDashboardPage from './residents/pages/DashboardPage';
import ResidentDocumentsPage from './residents/pages/DocumentsPage';
import ResidentBlotterPage from './residents/pages/BlotterPage';
import ResidentNewsPage from './residents/pages/NewsPage';
import ResidentProgramsPage from './residents/pages/ProgramsPage';
import ResidentAboutPage from './residents/pages/AboutPage';
import ResidentProfilePage from './residents/pages/ProfilePage';
import OfficialsPortal from './officials/OfficialsPortal';
import OfficialsIndexPage from './officials/pages/IndexPage';
import OfficialsLoginPage from './officials/pages/LoginPage';
import OfficialsDashboardPage from './officials/pages/DashboardPage';
import OfficialsResidentsPage from './officials/pages/ResidentsPage';
import OfficialsDocumentsPage from './officials/pages/DocumentsPage';
import OfficialsBlotterPage from './officials/pages/BlotterPage';
import OfficialsProgramsPage from './officials/pages/ProgramsPage';
import OfficialsBusinessesPage from './officials/pages/BusinessesPage';
import OfficialsNewsPage from './officials/pages/NewsPage';
import OfficialsProfilePage from './officials/pages/ProfilePage';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        
        {/* Resident Routes */}
        <Route path="/residents" element={<ResidentPortal />}>
          <Route index element={<ResidentIndexPage />} />
          <Route path="login" element={<ResidentLoginPage />} />
          <Route path="dashboard" element={<ResidentDashboardPage />} />
          <Route path="documents" element={<ResidentDocumentsPage />} />
          <Route path="blotter" element={<ResidentBlotterPage />} />
          <Route path="news" element={<ResidentNewsPage />} />
          <Route path="programs" element={<ResidentProgramsPage />} />
          <Route path="about" element={<ResidentAboutPage />} />
          <Route path="profile" element={<ResidentProfilePage />} />
        </Route>
        
        {/* Officials Routes */}
        <Route path="/officials" element={<OfficialsPortal />}>
          <Route index element={<OfficialsIndexPage />} />
          <Route path="login" element={<OfficialsLoginPage />} />
          <Route path="dashboard" element={<OfficialsDashboardPage />} />
          <Route path="residents" element={<OfficialsResidentsPage />} />
          <Route path="documents" element={<OfficialsDocumentsPage />} />
          <Route path="blotter" element={<OfficialsBlotterPage />} />
          <Route path="programs" element={<OfficialsProgramsPage />} />
          <Route path="businesses" element={<OfficialsBusinessesPage />} />
          <Route path="news" element={<OfficialsNewsPage />} />
          <Route path="profile" element={<OfficialsProfilePage />} />
        </Route>
      </Routes>
    </Router>
  );
}
