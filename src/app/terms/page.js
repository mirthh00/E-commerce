// pages/terms.js
import MessagingHeader from '@/components/MessagingHeader'

export default function Terms() {
  return (
      <main style={{backgroundColor:'white',color:'black'}} className='flex min-h-screen flex-col py-2 '>
      <MessagingHeader/>
      <div className="max-w-4xl mx-auto px-6 py-10 text-gray-800">
        <h1 className="text-3xl font-bold mb-6">Terms & Conditions</h1>

        <p className="mb-4 text-sm text-gray-600">Last updated: 1 July 2025</p>

        <section className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold">1. Who We Are</h2>
            <p>Bagit.co.za is an online fashion platform offering curated apparel and lifestyle products in South Africa.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">2. Eligibility</h2>
            <p>You must be 18+ or have legal guardian consent to use Bagsit.co.za.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">3. User Accounts</h2>
            <p>Keep your login secure. You're responsible for activity under your account.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">4. Orders & Payments</h2>
            <ul className="list-disc ml-6">
              <li>Prices are in ZAR and include VAT unless noted.</li>
              <li>Secure payment methods supported (e.g. PayFast).</li>
              <li>Orders are confirmed after payment is received.</li>
              <li>We reserve the right to cancel or refuse any order.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold">5. Returns & Refunds</h2>
            <p>
              Return within 7 days in original condition. Some items are non-returnable (e.g. swimwear). Refunds processed in 10 business days.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">6. Intellectual Property</h2>
            <p>All site content belongs to Bagsit.co.za or our partners. No copying allowed without permission.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">7. Prohibited Use</h2>
            <p>No unlawful activity, hacking, or misuse of the platform.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">8. Third-Party Links</h2>
            <p>We may link to external websites but don’t control or endorse them.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">9. Limitation of Liability</h2>
            <p>Use the platform at your own risk. We're not liable for indirect losses.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">10. Changes to These Terms</h2>
            <p>Terms may change. Continued use means you accept updates.</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">11. Contact Us</h2>
            <p>Email: <a href="mailto:support@bagsit.co.za" className="text-blue-600 underline">support@bagsit.co.za</a></p>
          </div>
        </section>
      </div>
    </main>
  )
}
