export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        {/* Hero / Title */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Terms of Service
          </h1>
          <p className="text-lg text-gray-600">
            Effective Date: January 30, 2026
          </p>
        </div>

        {/* Two-column layout: TOC + Content */}
        <div className="grid lg:grid-cols-[280px,1fr] gap-12">
          {/* Table of Contents (desktop sticky) */}
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Contents</h3>
              <nav className="space-y-2 text-sm">
                <a href="#section-1" className="block py-1.5 text-gray-600 hover:text-indigo-600 transition">
                  1. Acceptance of Terms
                </a>
                <a href="#section-2" className="block py-1.5 text-gray-600 hover:text-indigo-600 transition">
                  2. User Accounts
                </a>
                <a href="#section-3" className="block py-1.5 text-gray-600 hover:text-indigo-600 transition">
                  3. Acceptable Use
                </a>
                <a href="#section-4" className="block py-1.5 text-gray-600 hover:text-indigo-600 transition">
                  4. Intellectual Property
                </a>
                <a href="#section-5" className="block py-1.5 text-gray-600 hover:text-indigo-600 transition">
                  5. Termination
                </a>
                {/* ... more */}
              </nav>
            </div>
          </aside>

          {/* Main content */}
          <div className="prose prose-indigo prose-headings:text-gray-900 prose-a:text-indigo-600 max-w-none">
            <h2 id="section-1">1. Acceptance of Terms</h2>
            <p>
              By accessing or using the AuthDemo service, you agree to be bound by these Terms of Service. 
              If you do not agree to these terms, you must not use our services.
            </p>

            <h2 id="section-2">2. User Accounts</h2>
            <p>
              When you create an account with us, you must provide accurate and complete information. 
              You are responsible for safeguarding your password and for all activities that occur under your account.
            </p>

            {/* ... more sections ... */}

            <div className="mt-20 pt-10 border-t border-gray-200 text-center text-gray-600 text-sm">
              <p>
                Questions or concerns? Please contact us at{' '}
                <a href="mailto:support@authdemo.com" className="text-indigo-600 hover:underline">
                  support@authdemo.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}