import { User, Mail, Calendar, Shield, Edit2 } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

export default function Profile() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  return (
<div className="flex flex-col min-h-screen">
    <Header />
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-indigo-50/30 py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-10">
          <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-600"></div>
          <div className="px-8 pb-8 relative">
            <div className="absolute -top-16 left-8">
              <div className="w-32 h-32 rounded-full border-4 border-white bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-5xl font-bold shadow-lg">
                {user.fullName?.[0]?.toUpperCase() || 'U'}
              </div>
            </div>

            <div className="pt-20">
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">
                    {user.fullName || 'User Name'}
                  </h1>
                  <p className="text-gray-600 mt-1 flex items-center gap-2">
                    <Mail size={16} />
                    {user.email || 'email@example.com'}
                  </p>
                </div>
                <button className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
                  <Edit2 size={18} />
                  Edit Profile
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Information Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Personal Info */}
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
              <User size={20} className="text-indigo-600" />
              Personal Information
            </h2>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-gray-500">Full Name</label>
                <p className="font-medium text-gray-900 mt-1">{user.fullName || 'Not set'}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Email</label>
                <p className="font-medium text-gray-900 mt-1">{user.email || 'Not set'}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Member Since</label>
                <p className="font-medium text-gray-900 mt-1">January 2026</p>
              </div>
            </div>
          </div>

          {/* Security Info */}
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
              <Shield size={20} className="text-indigo-600" />
              Security
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">Two-Factor Authentication</p>
                  <p className="text-sm text-green-600">Enabled</p>
                </div>
                <button className="text-sm text-indigo-600 hover:text-indigo-800">Manage</button>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">Password</p>
                  <p className="text-sm text-gray-500">Last changed: 2 weeks ago</p>
                </div>
                <button className="text-sm text-indigo-600 hover:text-indigo-800">Change</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
   <Footer />
</div>
  );
}