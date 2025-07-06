// pages/privacy.js
import NotificationsHeader from '@/components/NotificationsHeader'

export default function PrivacyPolicy() {
  return (
   <main style={{backgroundColor:'white',color:'black'}} className='flex min-h-screen flex-col py-2 '>
   <NotificationsHeader/>
      <div className="max-w-4xl mx-auto px-6 py-10 text-gray-800">
        <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
        <p className="mb-4 text-sm text-gray-600">Last updated: 1 July 2025</p>

        <section className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold">1. Purpose of This Policy</h2>
            <p>This Privacy Policy outlines how Bagsit.co.za handles your personal information in line with the Protection of Personal Information Act (POPIA), Act No. 4 of 2013 of South Africa.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">2. What Information We Collect</h2>
            <ul className="list-disc ml-6">
              <li>Full name, email address, phone number, delivery address</li>
              <li>Payment information (processed securely, not stored)</li>
              <li>Device and browser metadata</li>
              <li>Shopping behaviour and preferences</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold">3. Why We Collect It (POPIA Section 11)</h2>
            <ul className="list-disc ml-6">
              <li>To process your orders and deliver products</li>
              <li>To provide customer service and support</li>
              <li>To personalise your shopping experience</li>
              <li>To meet legal obligations and detect fraud</li>
              <li>To send marketing with your consent</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold">4. Your POPIA Rights</h2>
            <p>As a data subject under POPIA, you have the right to:</p>
            <ul className="list-disc ml-6">
              <li>Access and correct your personal information</li>
              <li>Object to processing for direct marketing</li>
              <li>Request deletion or destruction of your personal data</li>
              <li>Withdraw consent at any time</li>
              <li>Lodge a complaint with the Information Regulator</li>
            </ul>
            <p>Email <a href="mailto:privacy@bagsit.co.za" className="text-blue-600 underline">privacy@bagsit.co.za</a> to exercise your rights.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">5. Cookies & Tracking</h2>
            <p>We use cookies and tools (like Google Analytics) to enhance your experience. You can adjust cookie preferences in your browser.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">6. Sharing of Information</h2>
            <p>We only share personal data with trusted third parties (e.g. couriers, payment processors) and only when necessary to fulfil your order or meet legal obligations.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">7. Cross-Border Data Transfers</h2>
            <p>If your data is transferred outside South Africa, we ensure that the receiving party provides an adequate level of protection as required by POPIA Section 72.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">8. Data Security</h2>
            <p>We apply technical and organisational measures (e.g., HTTPS, firewalls, access controls) to protect your data. No system is 100% immune, but we do our best to keep your information secure.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">9. Retention Period</h2>
            <p>We only retain your data for as long as necessary to fulfil the purpose it was collected for, or as required by law (e.g. tax compliance).</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">10. Children’s Privacy</h2>
            <p>Our services are not intended for users under 13 years old. We do not knowingly collect personal information from minors.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">11. Changes to This Policy</h2>
            <p>We may update this policy as laws or business needs evolve. Material changes will be posted here.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">12. Contact & Complaints</h2>
            <p>If you have privacy concerns or wish to lodge a complaint:</p>
            <p className="mt-2">
              <strong>Email:</strong>{' '}
              <a href="mailto:privacy@bagsit.co.za" className="text-blue-600 underline">
                privacy@bagit.co.za
              </a>
            </p>
            <p className="mt-2">
              <strong>Information Regulator (South Africa):</strong><br />
              JD House, 27 Stiemens Street, Braamfontein, Johannesburg<br />
              complaints.IR@justice.gov.za
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}
