import { useNavigate } from 'react-router-dom';

export default function ResidentIndexPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 font-poppins">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 mt-8 md:mt-0">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Welcome to Barangay Santiago</h1>
          <p className="text-lg text-gray-600">Resident Services Portal</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Get Started</h2>
          <button
            onClick={() => navigate('/residents/dashboard')}
            className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold py-4 rounded-xl hover:from-emerald-700 hover:to-teal-700 transition-all"
          >
            Go to Dashboard
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="font-bold text-emerald-600 mb-2">Available Services</h3>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li>✓ Request documents</li>
              <li>✓ File reports</li>
              <li>✓ View community programs</li>
              <li>✓ Check news updates</li>
            </ul>
          </div>
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="font-bold text-teal-600 mb-2">Quick Links</h3>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li>• Contact us for support</li>
              <li>• View official directory</li>
              <li>• Download forms</li>
              <li>• Check announcements</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
