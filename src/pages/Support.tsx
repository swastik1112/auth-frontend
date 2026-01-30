export default function Support() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-indigo-50/30 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Support Center</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We're here to help. Find answers or get in touch with our team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* FAQ Section */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Frequently Asked Questions</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">How do I reset my password?</h3>
                <p className="text-gray-600">Click "Forgot password" on the login page and follow the instructions sent to your email.</p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Is my data secure?</h3>
                <p className="text-gray-600">Yes — we use JWT authentication, HTTPS, and industry-standard encryption practices.</p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Can I delete my account?</h3>
                <p className="text-gray-600">Yes, go to Settings → Danger Zone and follow the account deletion process.</p>
              </div>
            </div>
          </div>

          {/* Contact Options */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Contact Us</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600 flex-shrink-0">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Email Support</h3>
                  <p className="text-gray-600 mt-1">support@authdemo.com</p>
                  <p className="text-sm text-gray-500 mt-1">We usually respond within 24 hours</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center text-purple-600 flex-shrink-0">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Live Chat</h3>
                  <p className="text-gray-600 mt-1">Available Mon–Fri, 9 AM – 6 PM IST</p>
                  <button className="mt-3 px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition text-sm font-medium">
                    Start Chat
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-indigo-50 rounded-2xl p-8 text-center border border-indigo-100">
          <h3 className="text-2xl font-semibold text-indigo-800 mb-4">Still need help?</h3>
          <p className="text-indigo-700 mb-6 max-w-2xl mx-auto">
            Our team is ready to assist you with any questions or issues.
          </p>
          <a
            href="mailto:support@authdemo.com"
            className="inline-flex items-center gap-2 px-8 py-4 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 transition shadow-md"
          >
            Email Support Team
          </a>
        </div>
      </div>
    </div>
  );
}