export default function CookiePolicy() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">Cookie Policy</h1>
          <p className="mt-4 text-lg text-gray-600">
            Last updated — January 30, 2026
          </p>
        </div>

        <div className="prose prose-lg prose-indigo mx-auto">
          <h2>What are cookies?</h2>
          <p>
            Cookies are small pieces of text sent to your browser when you visit a website. 
            They serve various functions like remembering login information, preferences, 
            and providing a better user experience.
          </p>

          <h2>Cookies we use</h2>
          <table className="min-w-full divide-y divide-gray-200 mt-6">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Type</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Purpose</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Duration</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Essential</td>
                <td className="px-6 py-4 text-sm text-gray-600">Authentication & security</td>
                <td className="px-6 py-4 text-sm text-gray-600">Session</td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Preferences</td>
                <td className="px-6 py-4 text-sm text-gray-600">Remember settings</td>
                <td className="px-6 py-4 text-sm text-gray-600">1 year</td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Analytics</td>
                <td className="px-6 py-4 text-sm text-gray-600">Usage statistics</td>
                <td className="px-6 py-4 text-sm text-gray-600">2 years</td>
              </tr>
            </tbody>
          </table>

          {/* ... more content ... */}

          <div className="mt-20 text-center text-gray-600">
            <p className="text-sm">
              Need more information? Contact us at{' '}
              <a href="mailto:support@authdemo.com" className="text-indigo-600 hover:underline font-medium">
                support@authdemo.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}