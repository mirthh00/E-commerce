// pages/returns.js
import FriendsHeader from '@/components/FriendsHeader'


export default function ReturnPolicy() {
  return (
      <main style={{backgroundColor:'white',color:'black'}} className='flex min-h-screen flex-col py-2 '>
<FriendsHeader/>
      <div className="max-w-4xl mx-auto px-6 py-10 text-gray-800">
        <h1 className="text-3xl font-bold mb-4">Return Policy</h1>
        <p className="text-sm text-gray-500 mb-8">Effective Date: 1 July 2025</p>

        <section className="space-y-6">
          <div>
            <p>
              At <strong>Bagsit.co.za</strong>, we want you to love what you bag. If you’re not completely happy with your order, we’ve made returns easy and fair.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">✅ How Long Do I Have?</h2>
            <ul className="list-disc pl-6">
              <li>You may return eligible items within <strong>7 days</strong> of receiving your order.</li>
              <li><strong>Same-day returns</strong> qualify for same-day refunds.</li>
              <li>Later returns are refunded on the day we receive the item.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">📦 What Can I Return?</h2>
            <p>Items that are:</p>
            <ul className="list-disc pl-6">
              <li>Unworn and unused</li>
              <li>In original packaging with tags</li>
              <li>Suitable for resale</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">🚫 What Can’t Be Returned?</h2>
            <p>We do not accept returns on:</p>
            <ul className="list-disc pl-6">
              <li>Underwear, swimwear, or intimate items</li>
              <li>Opened beauty or grooming items</li>
              <li>Items marked “Final Sale” or “Non-Returnable”</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">💰 How Will I Be Refunded?</h2>
            <ul className="list-disc pl-6">
              <li>Refunds go back to your original payment method</li>
              <li>They may take <strong>1–5 working days</strong> to reflect</li>
              <li>Voucher/discount refunds are reissued as store credit</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">🚚 How Do I Start a Return?</h2>
            <ol className="list-decimal pl-6 space-y-1">
              <li>Log in to your Bagsit.co.za account</li>
              <li>Go to <strong>My Orders → Request Return</strong></li>
              <li>Select the item(s) and reason</li>
              <li>Follow the instructions to return via courier or drop-off</li>
            </ol>
            <p className="mt-2">
              Need help? Email us at{' '}
              <a href="mailto:returns@bagsit.co.za" className="text-blue-600 underline">
                returns@bagsit.co.za
              </a>
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">🔁 Exchanges</h2>
            <p>
              We don’t offer direct exchanges. Just return the item and place a new order for what you want.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">⚠️ Return Conditions</h2>
            <ul className="list-disc pl-6">
              <li>Return shipping is your responsibility unless the item was faulty or incorrect</li>
              <li>Returned items must meet return criteria or they may be rejected</li>
              <li>Abuse of this policy may result in refusal of future returns</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">🧾 Proof of Purchase</h2>
            <p>
              We may require your order number or original proof of purchase to process a return.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">❤️ Need Help?</h2>
            <p>
              If anything’s unclear or if your item arrived damaged or incorrect, please reach out to us:
            </p>
            <p className="mt-2">
              📩{' '}
              <a href="mailto:returns@bagsit.co.za" className="text-blue-600 underline">
                returns@bagsit.co.za
              </a>
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}
