import { Bell,Shield, Lock, UserCog, Globe, Moon, LogOut } from 'lucide-react';
import { useState } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

export default function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
<div className="flex flex-col min-h-screen">
    <Header />
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-indigo-50/30 py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-10">Settings</h1>

        <div className="space-y-8">
          {/* Account Settings */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-100 bg-gray-50">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                <UserCog size={20} className="text-indigo-600" />
                Account Preferences
              </h2>
            </div>
            <div className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">Email Notifications</p>
                  <p className="text-sm text-gray-500">Receive emails about account activity</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifications}
                    onChange={() => setNotifications(!notifications)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">Dark Mode</p>
                  <p className="text-sm text-gray-500">Switch between light and dark theme</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={darkMode}
                    onChange={() => setDarkMode(!darkMode)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Security Settings */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-100 bg-gray-50">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                <Lock size={20} className="text-indigo-600" />
                Security
              </h2>
            </div>
            <div className="p-6 space-y-6">
              <button className="w-full flex items-center justify-between px-5 py-3 border border-gray-200 rounded-lg hover:bg-gray-25 transition">
                <div className="flex items-center gap-3">
                  <Lock size={20} className="text-gray-200" />
                  <span className="font-medium text-gray-300">Change Password</span>
                </div>
                <span className="text-indigo-600">→</span>
              </button>

              <button className="w-full flex items-center justify-between px-5 py-3 border border-gray-200 rounded-lg hover:bg-gray-25 transition">
                <div className="flex items-center gap-3">
                  <Shield size={20} className="text-gray-200" />
                  <span className="font-medium text-gray-300">Two-Factor Authentication</span>
                </div>
                <span className="text-indigo-600 font-medium">Enabled</span>
              </button>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="bg-white rounded-2xl shadow-lg border border-red-100 overflow-hidden">
            <div className="px-6 py-5 border-b border-red-100 bg-red-50">
              <h2 className="text-xl font-semibold text-red-800 flex items-center gap-2">
                <LogOut size={20} />
                Danger Zone
              </h2>
            </div>
            <div className="p-6">
              <button className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition">
                <LogOut size={18} />
                Log Out from All Devices
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
<Footer />
</div>
  );
}