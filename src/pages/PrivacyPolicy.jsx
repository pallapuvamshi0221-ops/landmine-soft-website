import React from 'react';
import { Link } from 'react-router-dom';

export default function PrivacyPolicy() {
  return (
    <div className="bg-white text-gray-900">
      {/* ========== HERO ========== */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Privacy Policy</h1>
          <p className="text-xl text-blue-100">Your privacy is important to us. Learn how we protect your data.</p>
        </div>
      </section>

      {/* ========== CONTENT ========== */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto prose prose-lg">
          <div className="space-y-8 text-gray-700">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">1. Introduction</h2>
              <p>
                Landmine Soft ("Company," "we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">2. Information We Collect</h2>
              <p className="mb-4">We may collect information about you in a variety of ways. The information we may collect on the Site includes:</p>
              <ul className="list-disc list-inside space-y-2 mb-4">
                <li><strong>Personal Data:</strong> Name, email address, phone number, company name, job title</li>
                <li><strong>Device Information:</strong> IP address, browser type, operating system</li>
                <li><strong>Usage Data:</strong> Pages visited, time spent, interactions with content</li>
                <li><strong>Payment Information:</strong> Credit card details (processed securely by third parties)</li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">3. How We Use Your Information</h2>
              <p className="mb-4">We use the information we collect in various ways, including to:</p>
              <ul className="list-disc list-inside space-y-2 mb-4">
                <li>Provide, operate, and maintain our website and services</li>
                <li>Improve, personalize, and expand our website and services</li>
                <li>Understand and analyze trends and preferences</li>
                <li>Develop new products, services, and features</li>
                <li>Communicate with you, including for customer service and marketing</li>
                <li>Process transactions and send transaction-related information</li>
                <li>Monitor and analyze usage and trends to improve user experience</li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">4. Data Security</h2>
              <p>
                We implement security measures designed to protect your personal information against unauthorized access and alterations. We use SSL encryption, secure databases, restricted access, and regular security audits. However, no method of transmission over the Internet is 100% secure.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">5. Your Rights</h2>
              <p className="mb-4">Depending on your location, you may have the following rights:</p>
              <ul className="list-disc list-inside space-y-2 mb-4">
                <li><strong>Access:</strong> Right to request a copy of your personal data</li>
                <li><strong>Rectification:</strong> Right to correct inaccurate data</li>
                <li><strong>Erasure:</strong> Right to request deletion of your data</li>
                <li><strong>Portability:</strong> Right to receive your data in a portable format</li>
                <li><strong>Objection:</strong> Right to object to data processing</li>
              </ul>
              <p>To exercise these rights, please contact us using the information provided at the end of this policy.</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">6. GDPR Compliance (EU Users)</h2>
              <p>
                If you are an EU resident, you have additional rights under the General Data Protection Regulation (GDPR). We process personal data on the basis of your consent, contractual necessity, or legitimate business interests. We maintain a record of processing activities and conduct Data Protection Impact Assessments for high-risk processing.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">7. Third-Party Services</h2>
              <p>
                We may employ third-party companies and individuals to facilitate our website and services. These third parties have access to your personal information only to perform tasks on our behalf and are obligated to maintain the confidentiality of your information.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">8. Cookies and Tracking</h2>
              <p>
                We use cookies and similar tracking technologies to track activity on our website. Some cookies are essential for the site to function, while others help us improve performance and user experience. You can configure your browser to refuse cookies, although some features may be affected.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">9. Contact Us</h2>
              <p className="mb-4">If you have questions about this Privacy Policy or our privacy practices, please contact us at:</p>
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <p className="font-semibold text-gray-900 mb-2">Landmine Soft</p>
                <p className="text-gray-700 mb-1">Email: privacy@landminesoft.com</p>
                <p className="text-gray-700 mb-1">Phone: +1 (555) 123-4567</p>
                <p className="text-gray-700">Address: San Francisco, CA 94105, United States</p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">10. Policy Updates</h2>
              <p>
                We may update this Privacy Policy from time to time to reflect changes in our practices or applicable laws. We will notify you of significant changes by posting the updated policy on our website and updating the "Last Updated" date below. Your continued use of our services following such notification constitutes your acceptance of the updated policy.
              </p>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-600 mt-8">
              <p className="text-gray-700 mb-4"><strong>Last Updated:</strong> February 26, 2026</p>
              <p className="text-gray-700"><strong>Effective Date:</strong> February 26, 2026</p>
            </div>
          </div>
        </div>
      </section>

      {/* ========== CTA ========== */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-700 mb-6">Have privacy concerns? We're here to help.</p>
          <Link to="/contact" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition inline-block">
            Contact Our Privacy Team
          </Link>
        </div>
      </section>
    </div>
  );
}
