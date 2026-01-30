// src/pages/PrivacyPolicy.tsx   (same structure works for Terms & Cookie Policy)

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Optional subtle header strip */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-700 py-16">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Privacy Policy
          </h1>
          <p className="mt-4 text-indigo-100 text-lg">
            Last updated: January 30, 2026
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 lg:px-8 py-12 lg:py-20 prose prose-indigo prose-headings:text-gray-900 prose-a:text-indigo-600 hover:prose-a:text-indigo-800 prose-li:marker:text-indigo-500 max-w-none">
        <h2>1. Introduction</h2>
        <p>
          AuthDemo ("we", "us", "our") is committed to protecting your personal information and your right to privacy. 
          If you have any questions or concerns about our policy, or our practices with regards to your personal information, 
          please contact us at support@authdemo.com.
        </p>

        <h2>2. Information We Collect</h2>
        <p>We collect personal information that you voluntarily provide to us when:</p>
        <ul>
          <li>registering on the site</li>
          <li>creating or updating your account</li>
          <li>logging in</li>
          <li>contacting us</li>
        </ul>

        <h2>3. How We Use Your Information</h2>
        <p>We use the information we collect or receive:</p>
        <ul>
          <li>To facilitate account creation and logon process</li>
          <li>To send administrative information (important updates, security alerts)</li>
          <li>To protect our Services and users</li>
          <li>To enforce our legal terms</li>
        </ul>

        <h2>4. Sharing Your Information</h2>
        <p>We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties.</p>

        {/* ... more sections ... */}

        <div className="mt-16 pt-10 border-t border-gray-200 text-center text-gray-600">
          <p className="text-sm">
            If you have any questions about this Privacy Policy, please contact us at{' '}
            <a href="mailto:support@authdemo.com" className="font-medium text-indigo-600 hover:underline">
              support@authdemo.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}