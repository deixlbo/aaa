'use client';

import { DashboardLayout } from '@/app/components/DashboardLayout';
import { useData, Resident, Document, BlotterReport, Program, Project, Official, Business } from '@/app/hooks/useData';
import { Activity, Users, FileText, AlertCircle, TrendingUp } from 'lucide-react';

export default function DashboardPage() {
  const [residents] = useData<Resident>('residents', []);
  const [documents] = useData<Document>('documents', []);
  const [blotters] = useData<BlotterReport>('blotters', []);
  const [programs] = useData<Program>('programs', []);
  const [projects] = useData<Project>('projects', []);

  const statCards = [
    {
      icon: Users,
      label: 'Total Residents',
      value: residents.length,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      icon: FileText,
      label: 'Pending Documents',
      value: documents.filter(d => d.status === 'pending').length,
      color: 'bg-amber-50 text-amber-600',
    },
    {
      icon: AlertCircle,
      label: 'Active Blotter Cases',
      value: blotters.filter(b => !['Resolved', 'Closed'].includes(b.status)).length,
      color: 'bg-red-50 text-red-600',
    },
    {
      icon: TrendingUp,
      label: 'Active Programs',
      value: programs.filter(p => p.status === 'Active').length,
      color: 'bg-green-50 text-green-600',
    },
  ];

  return (
    <DashboardLayout title="Dashboard" icon="📊">
      <div className="space-y-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm font-medium mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`${stat.color} p-3 rounded-xl`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activities */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center gap-2 mb-4">
              <Activity className="w-5 h-5 text-emerald-600" />
              <h2 className="text-lg font-bold text-gray-900">Recent Activities</h2>
            </div>
            <div className="space-y-3">
              {documents.slice(0, 3).map(doc => (
                <div key={doc.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-800 text-sm">{doc.docType}</p>
                    <p className="text-xs text-gray-500">{doc.requestor}</p>
                  </div>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                    doc.status === 'completed' ? 'bg-green-100 text-green-700' :
                    doc.status === 'processing' ? 'bg-blue-100 text-blue-700' :
                    'bg-amber-100 text-amber-700'
                  }`}>
                    {doc.status}
                  </span>
                </div>
              ))}
              {documents.length === 0 && (
                <p className="text-sm text-gray-500 text-center py-8">No recent activities</p>
              )}
            </div>
          </div>

          {/* System Status */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <h2 className="text-lg font-bold text-gray-900 mb-4">System Status</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Residents</span>
                <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: '75%' }}></div>
                </div>
                <span className="text-sm font-semibold text-gray-800">{residents.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Documents</span>
                <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-500 rounded-full" style={{ width: `${Math.min(documents.length * 10, 100)}%` }}></div>
                </div>
                <span className="text-sm font-semibold text-gray-800">{documents.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Programs</span>
                <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-green-500 rounded-full" style={{ width: `${Math.min(programs.length * 20, 100)}%` }}></div>
                </div>
                <span className="text-sm font-semibold text-gray-800">{programs.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Projects</span>
                <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-purple-500 rounded-full" style={{ width: `${Math.min(projects.length * 25, 100)}%` }}></div>
                </div>
                <span className="text-sm font-semibold text-gray-800">{projects.length}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Welcome Message */}
        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-2xl p-6">
          <h2 className="text-2xl font-bold text-emerald-900 mb-2">Welcome to Barangay Santiago</h2>
          <p className="text-emerald-700">Manage residents, documents, programs, and community activities with ease.</p>
        </div>
      </div>
    </DashboardLayout>
  );
}
