'use client';

import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/app/components/DashboardLayout';
import { User, Mail, Phone, MapPin, Calendar } from 'lucide-react';

export default function ProfilePage() {
  const [user, setUser] = useState({
    fullname: 'Juan Dela Cruz',
    email: 'admin@barangay.gov',
    role: 'Administrator',
    phone: '+63 912 345 6789',
    purok: 'Purok 1',
    street: 'Main Street',
    barangay: 'Santiago',
    municipality: 'San Antonio',
    province: 'Zambales',
    loginTime: '',
  });

  useEffect(() => {
    const auth = localStorage.getItem('auth');
    if (auth) {
      const parsed = JSON.parse(auth);
      setUser(prev => ({
        ...prev,
        email: parsed.email,
        loginTime: new Date(parsed.loginTime).toLocaleString(),
      }));
    }
  }, []);

  return (
    <DashboardLayout title="My Profile" icon="👤">
      <div className="max-w-4xl space-y-6">
        {/* Profile Header */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="h-32 bg-gradient-to-r from-emerald-600 to-teal-600"></div>
          <div className="px-6 py-6">
            <div className="flex flex-col md:flex-row gap-6 items-start md:items-end -mt-20">
              <div className="w-32 h-32 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-2xl flex items-center justify-center text-white font-bold text-4xl border-4 border-white shadow-lg">
                JDC
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">{user.fullname}</h1>
                <p className="text-emerald-600 font-semibold text-lg">{user.role}</p>
                <p className="text-gray-600 text-sm mt-1">Portal Administrator</p>
              </div>
            </div>
          </div>
        </div>

        {/* Information Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Contact Information */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Mail className="w-5 h-5 text-emerald-600" />
              Contact Information
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Email Address</label>
                <p className="text-gray-900 font-medium">{user.email}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Phone Number</label>
                <p className="text-gray-900 font-medium">{user.phone}</p>
              </div>
            </div>
          </div>

          {/* Address Information */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-emerald-600" />
              Address
            </h2>
            <div className="space-y-2 text-sm text-gray-900">
              <p><strong>Purok:</strong> {user.purok}</p>
              <p><strong>Street:</strong> {user.street}</p>
              <p><strong>Barangay:</strong> {user.barangay}</p>
              <p><strong>Municipality:</strong> {user.municipality}</p>
              <p><strong>Province:</strong> {user.province}</p>
            </div>
          </div>
        </div>

        {/* Session Information */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-emerald-600" />
            Session Information
          </h2>
          <div className="bg-emerald-50 rounded-lg p-4">
            <p className="text-sm text-gray-600">Last Login</p>
            <p className="text-lg font-semibold text-emerald-900">{user.loginTime || 'Current Session'}</p>
          </div>
        </div>

        {/* System Access */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">System Access</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'Dashboard', active: true },
              { name: 'Residents', active: true },
              { name: 'Documents', active: true },
              { name: 'Reports', active: true },
              { name: 'Programs', active: true },
              { name: 'Projects', active: true },
              { name: 'Officials', active: true },
              { name: 'Businesses', active: true },
            ].map(item => (
              <div key={item.name} className={`p-4 rounded-lg text-center font-medium text-sm ${
                item.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-500'
              }`}>
                {item.name}
              </div>
            ))}
          </div>
        </div>

        {/* Help & Support */}
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-blue-900 mb-2">Need Help?</h2>
          <p className="text-blue-800 text-sm mb-4">For technical support or questions, please contact the Barangay IT Office.</p>
          <div className="space-y-2 text-sm text-blue-800">
            <p><strong>Email:</strong> support@barangaysantiago.gov.ph</p>
            <p><strong>Phone:</strong> +63 (0) 2 1234 5678</p>
            <p><strong>Hours:</strong> Monday - Friday, 8:00 AM - 5:00 PM</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
