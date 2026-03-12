import { useNavigate } from 'react-router-dom';

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 font-poppins">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-600 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
              BS
            </div>
            <h1 className="font-bold text-gray-900">Barangay Santiago</h1>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">Barangay Santiago</h2>
          <p className="text-xl text-gray-600 mb-8">Integrated Community Management Portal</p>
          <p className="text-gray-500">Serving San Antonio, Zambales</p>
        </div>

        {/* Portal Selection */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Residents Portal */}
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all transform hover:scale-105">
            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 h-32"></div>
            <div className="p-8 -mt-16 relative z-10">
              <div className="w-20 h-20 bg-emerald-400 rounded-2xl flex items-center justify-center text-4xl mx-auto mb-6 shadow-lg">
                👥
              </div>
              <h3 className="text-2xl font-bold text-emerald-900 text-center mb-3">Residents Portal</h3>
              <p className="text-gray-600 text-center mb-6">Access community services, request documents, file reports, and stay updated with news and programs.</p>
              <button
                onClick={() => navigate('/residents')}
                className="w-full px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl font-bold hover:from-emerald-700 hover:to-teal-700 transition-all duration-300"
              >
                Enter Residents Portal
              </button>
            </div>
          </div>

          {/* Officials Portal */}
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all transform hover:scale-105">
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 h-32"></div>
            <div className="p-8 -mt-16 relative z-10">
              <div className="w-20 h-20 bg-blue-400 rounded-2xl flex items-center justify-center text-4xl mx-auto mb-6 shadow-lg">
                🏛️
              </div>
              <h3 className="text-2xl font-bold text-blue-900 text-center mb-3">Officials Portal</h3>
              <p className="text-gray-600 text-center mb-6">Manage residents, process documents, oversee programs, and administer community affairs efficiently.</p>
              <button
                onClick={() => navigate('/officials')}
                className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-bold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300"
              >
                Enter Officials Portal
              </button>
            </div>
          </div>
        </div>

        {/* Info Section */}
        <div className="grid md:grid-cols-3 gap-8 mt-20 max-w-5xl mx-auto">
          {[
            { icon: '📱', title: 'Mobile Responsive', desc: 'Works perfectly on all devices' },
            { icon: '🔒', title: 'Secure Access', desc: 'Protected with authentication' },
            { icon: '⚡', title: 'Fast & Smooth', desc: 'Instant transitions and interactions' },
          ].map((item, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 shadow-sm text-center hover:shadow-md transition-shadow">
              <div className="text-4xl mb-3">{item.icon}</div>
              <h4 className="font-bold text-gray-900 mb-1">{item.title}</h4>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="mb-1">Barangay Santiago • San Antonio, Zambales</p>
          <p className="text-gray-400 text-sm">© 2025 Municipal Government. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
