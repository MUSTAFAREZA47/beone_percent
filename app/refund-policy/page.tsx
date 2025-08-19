export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Refund Policy
          </h1>
          
          <div className="prose prose-gray dark:prose-invert max-w-none">
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              <strong>Last updated:</strong> {new Date().toLocaleDateString()}
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                1. Overview
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                At BeOne Percent, we are committed to providing high-quality trading education and 
                ensuring customer satisfaction. This refund policy outlines the terms and conditions 
                for refunds on our services and products.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                2. Free Services
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Currently, all our trading courses and educational content are provided free of charge. 
                As such, no refunds are applicable for these services.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                3. Premium Services (Future)
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                For any future premium services or paid products we may offer, the following refund 
                policy will apply:
              </p>
              <ul className="list-disc pl-6 text-gray-600 dark:text-gray-400 mb-4">
                <li><strong>30-Day Money-Back Guarantee:</strong> Full refund within 30 days of purchase</li>
                <li><strong>Course Completion:</strong> Refund available if not satisfied after completing 25% of course content</li>
                <li><strong>Technical Issues:</strong> Refund if technical problems prevent access to purchased content</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                4. Refund Eligibility
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                To be eligible for a refund, you must meet the following criteria:
              </p>
              <ul className="list-disc pl-6 text-gray-600 dark:text-gray-400 mb-4">
                <li>Request refund within the specified time period</li>
                <li>Provide valid reason for refund request</li>
                <li>Not have violated our terms of service</li>
                <li>Not have downloaded or accessed significant portions of paid content</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                5. Non-Refundable Items
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                The following items are non-refundable:
              </p>
              <ul className="list-disc pl-6 text-gray-600 dark:text-gray-400 mb-4">
                <li>Downloaded digital content or materials</li>
                <li>Completed one-on-one coaching sessions</li>
                <li>Community membership fees (after 7 days)</li>
                <li>Custom trading plans or strategies</li>
                <li>Gift cards or promotional credits</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                6. Refund Process
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                To request a refund, follow these steps:
              </p>
              <ol className="list-decimal pl-6 text-gray-600 dark:text-gray-400 mb-4">
                <li>Contact our support team at refunds@beonepercent.com</li>
                <li>Include your order number and reason for refund</li>
                <li>Provide any relevant documentation or screenshots</li>
                <li>Wait for our review and response (within 3-5 business days)</li>
                <li>If approved, refund will be processed within 5-10 business days</li>
              </ol>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                7. Refund Methods
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Refunds will be issued using the original payment method:
              </p>
              <ul className="list-disc pl-6 text-gray-600 dark:text-gray-400 mb-4">
                <li>Credit/Debit Cards: Refunded to original card</li>
                <li>PayPal: Refunded to PayPal account</li>
                <li>Bank Transfer: Refunded to original bank account</li>
                <li>Cryptocurrency: Refunded in equivalent value</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                8. Processing Time
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Refund processing times vary by payment method:
              </p>
              <ul className="list-disc pl-6 text-gray-600 dark:text-gray-400 mb-4">
                <li>Credit/Debit Cards: 5-10 business days</li>
                <li>PayPal: 3-5 business days</li>
                <li>Bank Transfer: 7-14 business days</li>
                <li>Cryptocurrency: 1-3 business days</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                9. Partial Refunds
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                In certain circumstances, we may offer partial refunds:
              </p>
              <ul className="list-disc pl-6 text-gray-600 dark:text-gray-400 mb-4">
                <li>If you've accessed more than 25% of course content</li>
                <li>For subscription services (prorated refund)</li>
                <li>When technical issues affect partial access</li>
                <li>For bundled services where only part is unsatisfactory</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                10. Dispute Resolution
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                If you disagree with our refund decision:
              </p>
              <ul className="list-disc pl-6 text-gray-600 dark:text-gray-400 mb-4">
                <li>Contact our customer service team for review</li>
                <li>Provide additional evidence or documentation</li>
                <li>Request escalation to management if necessary</li>
                <li>Consider mediation or arbitration for unresolved disputes</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                11. Special Circumstances
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                We may consider refunds in special circumstances:
              </p>
              <ul className="list-disc pl-6 text-gray-600 dark:text-gray-400 mb-4">
                <li>Medical emergencies preventing course completion</li>
                <li>Death of immediate family member</li>
                <li>Natural disasters or major life events</li>
                <li>Technical failures on our platform</li>
                <li>Instructor unavailability for extended periods</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                12. Contact Information
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                For refund requests or questions about this policy:
              </p>
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <p className="text-gray-600 dark:text-gray-400 mb-2">
                  <strong>Email:</strong> refunds@beonepercent.com
                </p>
                <p className="text-gray-600 dark:text-gray-400 mb-2">
                  <strong>Phone:</strong> +1 (555) 123-4567
                </p>
                <p className="text-gray-600 dark:text-gray-400 mb-2">
                  <strong>Support Hours:</strong> Monday - Friday, 9:00 AM - 6:00 PM EST
                </p>
                <p className="text-gray-600 dark:text-gray-400">
                  <strong>Address:</strong> 123 Trading Street, New York, NY 10001, United States
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                13. Policy Updates
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                We reserve the right to modify this refund policy at any time. Changes will be 
                effective immediately upon posting. Continued use of our services constitutes 
                acceptance of the updated policy.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
} 