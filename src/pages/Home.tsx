// src/pages/Home.tsx
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import { User, Clock, Calendar, ShieldCheck } from 'lucide-react';

export default function Home() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      {/* Main content */}
      <main className="flex-grow bg-gradient-to-br from-gray-50 via-white to-indigo-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Welcome Hero */}
          <div className="mb-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl shadow-xl overflow-hidden text-white">
            <div className="px-8 py-16 relative">
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="relative z-10 max-w-3xl">
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                  Hello{user.fullName ? ` ${user.fullName}` : ''} 👋
                </h2>
                <p className="text-xl text-indigo-100 mb-10">
                  You're successfully authenticated. Welcome to your personal dashboard.
                </p>
                <div className="flex flex-wrap gap-4">
                  <button className="px-8 py-4 bg-white text-indigo-700 font-semibold rounded-xl shadow-lg hover:bg-indigo-50 transition">
                    Explore Dashboard
                  </button>
                  <button className="px-8 py-4 border-2 border-white/40 text-white font-semibold rounded-xl hover:bg-white/10 transition">
                    View Documentation
                  </button>
                </div>
              </div>
            </div>
          </div>

         {/* // Inside <main> ... after the hero card */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {/* Card 1 - Active Sessions */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Active Sessions</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">4</p>
                </div>
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center text-white shadow-md">
                  <User size={28} />
                </div>
              </div>
              <div className="flex items-center text-sm">
                <span className="text-emerald-600 font-medium">+2</span>
                <span className="text-gray-500 ml-1.5">from last week</span>
              </div>
            </div>
            <div className="h-1 bg-gradient-to-r from-green-400 to-emerald-500"></div>
          </div>

          {/* Card 2 - Last Login */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Last Login</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">Today</p>
                </div>
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white shadow-md">
                  <Clock size={28} />
                </div>
              </div>
              <div className="flex items-center text-sm">
                <span className="text-blue-600 font-medium">14:37</span>
                <span className="text-gray-500 ml-1.5">IST • Ahmedabad</span>
              </div>
            </div>
            <div className="h-1 bg-gradient-to-r from-blue-400 to-indigo-500"></div>
          </div>

          {/* Card 3 - Account Age */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Member Since</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">Jan 2026</p>
                </div>
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center text-white shadow-md">
                  <Calendar size={28} />
                </div>
              </div>
              <div className="flex items-center text-sm">
                <span className="text-purple-600 font-medium">18 days</span>
                <span className="text-gray-500 ml-1.5">total</span>
              </div>
            </div>
            <div className="h-1 bg-gradient-to-r from-purple-400 to-pink-500"></div>
          </div>

          {/* Card 4 - Security Status */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Security</p>
                  <p className="text-3xl font-bold text-emerald-600 mt-1">Excellent</p>
                </div>
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white shadow-md">
                  <ShieldCheck size={28} />
                </div>
              </div>
              <div className="flex items-center text-sm">
                <span className="text-emerald-600 font-medium">2FA Enabled</span>
                <span className="text-gray-500 ml-1.5">• Password strong</span>
              </div>
            </div>
            <div className="h-1 bg-gradient-to-r from-emerald-400 to-teal-500"></div>
          </div>
        </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}