// pages/how-it-works.js
import MarketHeader from '@/components/MarketHeader'

export default function HowItWorks() {
  return (
    <main style={{backgroundColor:'white',color:'black'}} className='flex min-h-screen flex-col py-2 '>
      <MarketHeader/>

      <div className="max-w-4xl mx-auto px-6 py-10 text-gray-800">
        <h1 className="text-3xl font-bold mb-6">How Bagsit.co.za Works</h1>

        <section className="space-y-10 text-[16px] leading-relaxed">
        <div>
            <h2 className="text-xl font-semibold mb-2">Firstly why the name and no apps?</h2>
            <p className="text-xl font-semibold mb-2">
              The name Bagsit comes from the saying that "Those who want it most, Bags it.", it serves as a reminder to bag the things we want the most in life in this case it can 
              be clothing styles or lifestyle items.
            </p>
            <p className="text-xl font-semibold mb-2">
              Bagsit is built to work beautifully on any device — no download needed.
Shop, save, and check out instantly from your browser.
We’ll only launch apps when they’re truly worth your time and storage, we're developing apps that will not eat your storage and will be lightweight so hang tight.
            </p>
            
          </div>
            <div>
            <h2 className="text-xl font-semibold mb-2">Why few items?</h2>
            <p className="text-xl font-semibold mb-2">
              To keep the platform simple and curated, we release new 5 looks daily for both Men and Women. We replace sold out looks fast so check in daily so you do not miss out because our items are limited and will never be made available again once sold out.
            </p>
          
            
          </div>
          {/* 1 */}
          <div>
            <h2 className="text-xl font-semibold mb-2">🛍️ 1. Discover Unique Styles</h2>
            <p>
              Bagit.co.za is your fashion destination for looks that match your vibe, occasion, or color mood. You can browse our collections using:
            </p>
            <ul className="list-disc pl-6 mt-2">
              <li>Search bar (e.g. “red dress for date night”)</li>
              <li>Curated picks and trending tags</li>
            </ul>
          </div>

          {/* 2 */}
          <div>
            <h2 className="text-xl font-semibold mb-2">👤 2. Create Your Account (or Check Out as Guest)</h2>
            <p>
              You can sign up with your email, Google, or Apple. Having an account gives you:
            </p>
            <ul className="list-disc pl-6 mt-2">
              <li>Order tracking & history</li>
              <li>Faster checkouts</li>
              <li>Returns management</li>
              <li>Wishlist saving</li>
            </ul>
            <p className="mt-2">
              Guest checkout is available — but you’ll miss out on saved info and order tracking.
            </p>
          </div>

          {/* 3 */}
          <div>
            <h2 className="text-xl font-semibold mb-2">🛒 3. Add to Bag & Checkout</h2>
            <p>
              Found something you love? Click “Add to Bag”. Once ready, proceed to checkout and choose:
            </p>
            <ul className="list-disc pl-6 mt-2">
              <li>Secure payment method (e.g. PayFast, Card, Instant EFT)</li>
              <li>Shipping address</li>
              <li>Voucher or discount (if you have one)</li>
            </ul>
            <p className="mt-2">You'll receive an order confirmation by email right away.</p>
          </div>

          {/* 4 */}
          <div>
            <h2 className="text-xl font-semibold mb-2">🚚 4. Shipping & Delivery</h2>
            <p>
              We deliver across South Africa using trusted couriers. Delivery times depend on your location but typically take:
            </p>
            <ul className="list-disc pl-6 mt-2">
              <li>1–3 working days in major metros</li>
              <li>2–5 working days in other areas</li>
            </ul>
            <p className="mt-2">
              You’ll receive tracking info once your package leaves our warehouse.
            </p>
          </div>

          {/* 5 */}
          <div>
            <h2 className="text-xl font-semibold mb-2">📦 5. Returns & Refunds</h2>
            <p>
              Didn’t love it? No stress — you can return your item within <strong>7 days</strong>. Same-day returns get refunded the same day. Later returns are refunded once we receive the item.
            </p>
            <p className="mt-2">
              Just log into your account and go to <strong>My Orders → Request Return</strong>.
            </p>
            <p className="mt-2">
              Full Return Policy: <a href="/returns" className="text-blue-600 underline">Read here</a>
            </p>
          </div>

          {/* 6 */}
          <div>
            <h2 className="text-xl font-semibold mb-2">🧾 6. Your Profile & Orders</h2>
            <p>From your account dashboard, you can:</p>
            <ul className="list-disc pl-6 mt-2">
              <li>Track deliveries</li>
              <li>Manage returns</li>
              <li>Request new features</li>
              <li>Update your info</li>
            </ul>
          </div>

          {/* 7 */}
          <div>
            <h2 className="text-xl font-semibold mb-2">💬 7. Request Features or Help</h2>
            <p>
              Feel like we’re missing something? You can suggest features or get support right from your account. Just go to:
            </p>
            <p className="mt-2 font-medium">Account → Help & Features → “Request New Feature”</p>
          </div>

          {/* 8 */}
          <div>
            <h2 className="text-xl font-semibold mb-2">🔐 8. Privacy & Security</h2>
            <p>
              Your data is protected under South Africa’s POPIA laws. We use encrypted payment gateways and never store sensitive card info.
            </p>
            <p className="mt-2">
              Read our <a href="/privacy" className="text-blue-600 underline">Privacy Policy</a> for more.
            </p>
          </div>

          {/* Final */}
          <div>
            <h2 className="text-xl font-semibold mb-2">✨ That’s It!</h2>
            <p>
              Bagit.co.za is built to be simple, stylish, and smart. Whether you’re shopping by occasion, color, or just vibing — we’re here to help you look and feel your best.
            </p>
            <p className="mt-4">Let the bagging begin 🛍️</p>
          </div>
        </section>
      </div>
 </main>
  )
}
