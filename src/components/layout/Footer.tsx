export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand & Description */}
          <div>
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-2xl">
                S
              </div>
              <span className="ml-3 text-xl font-semibold text-white">AuthPro</span>
            </div>
            <p className="text-gray-400">
              Secure authentication & user management built with React, Tailwind, and ASP.NET Core.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/" className="hover:text-indigo-400 transition">Home</a></li>
              <li><a href="/profile" className="hover:text-indigo-400 transition">Profile</a></li>
              <li><a href="/settings" className="hover:text-indigo-400 transition">Settings</a></li>
              <li><a href="/support" className="hover:text-indigo-400 transition">Support</a></li>
            </ul>
          </div>

          {/* Legal & Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li><a href="/privacy-policy" className="hover:text-indigo-400 transition">Privacy Policy</a></li>
              <li><a href="/terms-of-service" className="hover:text-indigo-400 transition">Terms of Service</a></li>
              <li><a href="/cookie-policy" className="hover:text-indigo-400 transition">Cookie Policy</a></li>
              </ul>
            <p className="mt-6 text-sm text-gray-500">
              © {new Date().getFullYear()} AuthPro. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}