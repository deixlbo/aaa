import { useNavigate } from 'react-router-dom';

export default function OfficialsIndexPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 font-poppins">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 mt-8 md:mt-0">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Officials Portal</h1>
          <p className="text-lg text-gray-600">Barangay Santiago Administration</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Start</h2>
          <button
            onClick={() => navigate('/officials/dashboard')}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-4 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all"
          >
            Go to Dashboard
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="font-bold text-blue-600 mb-3">Administrative Tools</h3>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li>✓ Manage residents</li>
              <li>✓ Process documents</li>
              <li>✓ Track programs</li>
              <li>✓ Manage reports</li>
            </ul>
          </div>
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="font-bold text-indigo-600 mb-3">Community Management</h3>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li>• Business registration</li>
              <li>• News & announcements</li>
              <li>• Blotter administration</li>
              <li>• Official records</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
