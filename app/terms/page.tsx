export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Terms and Conditions
          </h1>
          
          <div className="prose prose-gray dark:prose-invert max-w-none">
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              <strong>Last updated:</strong> {new Date().toLocaleDateString()}
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                1. Acceptance of Terms
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                By accessing and using BeOne Percent's trading education platform, you accept and agree 
                to be bound by the terms and provision of this agreement. If you do not agree to abide 
                by the above, please do not use this service.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                2. Description of Service
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                BeOne Percent provides online trading education, including but not limited to:
              </p>
              <ul className="list-disc pl-6 text-gray-600 dark:text-gray-400 mb-4">
                <li>Online trading courses and tutorials</li>
                <li>Educational materials and resources</li>
                <li>Community forums and discussions</li>
                <li>Trading tools and calculators</li>
                <li>Live trading sessions and webinars</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                3. User Accounts
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                To access certain features of our service, you must create an account. You are responsible for:
              </p>
              <ul className="list-disc pl-6 text-gray-600 dark:text-gray-400 mb-4">
                <li>Maintaining the confidentiality of your account credentials</li>
                <li>All activities that occur under your account</li>
                <li>Providing accurate and complete information</li>
                <li>Notifying us immediately of any unauthorized use</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                4. Educational Content
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Our educational content is provided for informational and educational purposes only. 
                We do not guarantee the accuracy, completeness, or usefulness of any information. 
                Trading involves substantial risk and is not suitable for all investors.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                5. No Investment Advice
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                BeOne Percent does not provide investment advice, financial advice, or trading advice. 
                Our content is educational in nature and should not be considered as a recommendation 
                to buy, sell, or hold any financial instrument.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                6. Risk Disclosure
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Trading financial instruments involves substantial risk of loss and is not suitable 
                for all investors. You should carefully consider your financial situation, risk tolerance, 
                and investment objectives before making any trading decisions.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                7. User Conduct
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                You agree not to use our service to:
              </p>
              <ul className="list-disc pl-6 text-gray-600 dark:text-gray-400 mb-4">
                <li>Violate any applicable laws or regulations</li>
                <li>Infringe on intellectual property rights</li>
                <li>Harass, abuse, or harm other users</li>
                <li>Spread false or misleading information</li>
                <li>Attempt to gain unauthorized access to our systems</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                8. Intellectual Property
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                All content, features, and functionality on our platform are owned by BeOne Percent 
                and are protected by copyright, trademark, and other intellectual property laws. 
                You may not reproduce, distribute, or create derivative works without our permission.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                9. Privacy Policy
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Your privacy is important to us. Please review our Privacy Policy, which also governs 
                your use of our service, to understand our practices.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                10. Disclaimers
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Our service is provided "as is" without warranties of any kind. We disclaim all warranties, 
                express or implied, including but not limited to warranties of merchantability, fitness 
                for a particular purpose, and non-infringement.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                11. Limitation of Liability
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                In no event shall BeOne Percent be liable for any indirect, incidental, special, 
                consequential, or punitive damages arising out of or relating to your use of our service.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                12. Termination
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                We may terminate or suspend your account and access to our service at any time, 
                with or without cause, with or without notice. You may also terminate your account 
                at any time by contacting us.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                13. Governing Law
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                These terms shall be governed by and construed in accordance with the laws of the 
                State of New York, without regard to its conflict of law provisions.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                14. Changes to Terms
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                We reserve the right to modify these terms at any time. We will notify users of any 
                material changes by posting the new terms on this page and updating the "Last updated" date.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                15. Contact Information
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                If you have any questions about these terms and conditions, please contact us:
              </p>
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <p className="text-gray-600 dark:text-gray-400 mb-2">
                  <strong>Email:</strong> legal@beonepercent.com
                </p>
                <p className="text-gray-600 dark:text-gray-400 mb-2">
                  <strong>Phone:</strong> +1 (555) 123-4567
                </p>
                <p className="text-gray-600 dark:text-gray-400">
                  <strong>Address:</strong> 123 Trading Street, New York, NY 10001, United States
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
} 