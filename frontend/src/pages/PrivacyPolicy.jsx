export default function PrivacyPolicy() {
  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '40px 20px', lineHeight: 1.6 }}>
      <h1>Privacy Policy — XL Peptides Dashboard</h1>
      <p><em>Last updated: December 4, 2026</em></p>

      <p>
        This policy covers the internal XL Peptides Dashboard application ("the Dashboard"),
        used by XL Peptides staff to view store sales, marketing and advertising performance
        data. It is not a public-facing product and is not offered to third parties.
      </p>

      <h2>1. Overview</h2>
      <p>
        The Dashboard is an internal business-intelligence tool built for XL Peptides to
        monitor store sales, orders, customers, refunds and marketing/advertising performance
        in one place. It connects to our own WooCommerce store and, optionally, to our own
        Google Ads and Google Analytics 4 accounts. It does not collect data from the public,
        and it is not used to track or profile individual website visitors or customers beyond
        what WooCommerce and Google already record for order fulfillment and
        marketing-performance purposes.
      </p>

      <h2>2. Information We Access</h2>
      <p>The Dashboard reads the following data, all of which already exists in our own systems:</p>
      <ul>
        <li>
          <strong>Store data (via the WooCommerce REST API):</strong> orders, order line items,
          refunds, payment method, order status, and customer records (name, email, order
          history) associated with purchases on xlpeptides.com.
        </li>
        <li>
          <strong>Order attribution data:</strong> UTM parameters and referrer information
          WooCommerce records at checkout, used to classify which marketing channel (e.g.
          Google Ads, organic search, email, social, Amazon, X) contributed to a sale.
        </li>
        <li>
          <strong>Google Ads data (optional, only if connected):</strong> campaign names, ad
          spend, clicks, impressions, click-through rate, cost-per-click and conversion data
          for our own Google Ads account.
        </li>
        <li>
          <strong>Google Analytics 4 data (optional, only if connected):</strong> aggregate
          session and conversion-rate metrics for our own GA4 property.
        </li>
      </ul>
      <p>
        The Dashboard does not access email content, payment card numbers, passwords, or any
        data outside the scopes listed above.
      </p>

      <h2>3. How We Use Information</h2>
      <p>
        Data accessed by the Dashboard is used only to generate internal reports and charts:
        sales summaries, order and customer trends, refund tracking, and marketing-channel /
        Google Ads performance metrics such as ACOS, ROAS and TACOS. This information is used
        solely to help XL Peptides staff understand business performance and marketing
        effectiveness.
      </p>

      <h2>4. Data Sharing</h2>
      <p>
        We do not sell, rent or share the data accessed by the Dashboard with any third party.
        Data flows only between: our WooCommerce store, our own Google Ads and GA4 accounts
        (where connected), and the Dashboard application itself, for display to authorized XL
        Peptides staff.
      </p>

      <h2>5. Data Storage and Security</h2>
      <p>
        The Dashboard does not permanently duplicate or store a separate copy of store or
        advertising data; it queries WooCommerce, Google Ads and GA4 on demand and renders the
        results. Access to the Dashboard is restricted to authorized staff via login
        credentials. The application and its server infrastructure are secured with HTTPS
        encryption, and credentials used to connect to Google services are stored only in
        server-side environment configuration, never exposed to the browser or any
        public-facing page.
      </p>

      <h2>6. Data Retention</h2>
      <p>
        The Dashboard itself retains no independent copy of the data it displays beyond the
        current session/cache used to render reports. The underlying records (orders,
        customers, ad performance) are retained according to WooCommerce's and Google's own
        standard retention practices, as governed by our store's own data retention policy.
      </p>

      <h2>7. Google API Services User Data Policy</h2>
      <p>
        XL Peptides Dashboard's use and transfer of information received from Google APIs
        adheres to the{' '}
        <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noreferrer">
          Google API Services User Data Policy
        </a>
        , including the Limited Use requirements. Data obtained through Google Ads and Google
        Analytics APIs is used only to display aggregate advertising and analytics performance
        metrics to authorized XL Peptides staff within the Dashboard, and is not used for any
        advertising, profiling, or resale purpose, and is not transferred to any third party.
      </p>

      <h2>8. Your Rights</h2>
      <p>
        As this is an internal tool used on data already governed by XL Peptides' store privacy
        policy, any customer wishing to exercise data rights (access, correction, deletion)
        regarding their order data should contact XL Peptides directly through the store's main
        customer-support channel rather than through this Dashboard.
      </p>

      <h2>9. Changes to This Policy</h2>
      <p>
        We may update this policy from time to time as the Dashboard's features change. The
        "Last updated" date at the top of this document reflects the most recent revision.
      </p>

      <h2>10. Contact</h2>
      <p>
        Questions about this policy or the Dashboard's data practices can be directed to XL
        Peptides at the contact details listed on xlpeptides.com.
      </p>
    </div>
  );
}
