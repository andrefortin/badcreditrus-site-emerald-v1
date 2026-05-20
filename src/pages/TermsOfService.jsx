import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Scales } from '@phosphor-icons/react'

function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 30, filter: 'blur(4px)' }}
      animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
      transition={{ duration: 0.6, delay, ease: [0.32, 0.72, 0, 1] }}
    >
      {children}
    </motion.div>
  )
}

export default function TermsOfService() {
  const sections = [
    {
      title: 'Acceptance of Terms',
      content: `By accessing or using the Bad Credit R Us website and services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website or services.

We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting to the website. Your continued use of our services after any modifications indicates your acceptance of the updated terms.`,
    },
    {
      title: 'Services Description',
      content: `Bad Credit R Us provides credit repair evaluation services, which include:

• Reviewing your credit reports for inaccurate, outdated, duplicated, or unverifiable information
• Identifying items that may be eligible for challenge with credit bureaus
• Guiding you through the documentation needed to support disputes
• Communicating with credit bureaus on your behalf regarding disputed items

Our services are strictly limited to challenging information that meets the legal standard for dispute under the Fair Credit Reporting Act (FCRA) and applicable laws.`,
    },
    {
      title: 'No Guarantees',
      content: `Credit repair outcomes depend on multiple factors including the accuracy of your credit file, bureau response times, documentation quality, and the specific items being challenged. Bad Credit R Us makes the following explicit disclaimers:

• We do not guarantee any specific credit score increase
• We do not guarantee that any particular item will be deleted or corrected
• Results vary by individual file, bureau, and supporting documentation
• Timelines are estimates and may vary based on bureau processing

No credit repair organization, including Bad Credit R Us, has the right to remove accurate, current, and verifiable information from a credit report.`,
    },
    {
      title: 'Client Responsibilities',
      content: `To receive our services effectively, you agree to:

• Provide accurate and complete information about your credit history and the items you want reviewed
• Obtain your own credit reports from the major credit bureaus as needed
• Provide requested documentation in a timely manner
• Review and approve items before they are submitted for challenge
• Notify us of any changes to your contact information

Failure to fulfill these responsibilities may delay or limit the effectiveness of our services.`,
    },
    {
      title: 'Billing and Payment',
      content: `Our service operates on a pay-for-results model:

• There is no setup fee, enrollment fee, or monthly retainer
• You pay only when a deletion or correction is confirmed on your credit report
• Fees are disclosed and agreed upon before any work begins
• Payment is due upon confirmation of a successful deletion or correction

We do not charge for items that are not successfully deleted or corrected. All fees are transparent and communicated before any charges are incurred.`,
    },
    {
      title: 'Cancellation',
      content: `You may cancel your service relationship with Bad Credit R Us at any time by providing written notice via email to support@badcreditrus.com.

Upon cancellation:

• We will cease work on your file
• You remain responsible for any fees related to deletions or corrections confirmed before cancellation
• We will provide a summary of work completed to date upon request

There are no cancellation fees or penalties.`,
    },
    {
      title: 'Intellectual Property',
      content: `All content on the Bad Credit R Us website, including text, graphics, logos, images, and software, is the property of Bad Credit R Us or its content suppliers and is protected by copyright, trademark, and other intellectual property laws.

You may not reproduce, distribute, modify, create derivative works of, publicly display, or otherwise use any content from our website without our prior written consent. The Bad Credit R Us name and logo are trademarks and may not be used without permission.`,
    },
    {
      title: 'Limitation of Liability',
      content: `To the fullest extent permitted by applicable law, Bad Credit R Us shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from or related to your use of our website or services.

Our total liability for any claim arising from our services is limited to the amount you have paid us for those specific services. This limitation applies regardless of the legal theory on which the claim is based.

Some jurisdictions do not allow certain limitations of liability, so these limitations may not apply to you.`,
    },
    {
      title: 'Third-Party Links',
      content: `Our website may contain links to third-party websites or services that are not owned or controlled by Bad Credit R Us. We are not responsible for the content, privacy policies, or practices of any third-party websites.

We encourage you to review the terms and privacy policies of any third-party sites you visit.`,
    },
    {
      title: 'Dispute Resolution',
      content: `Any dispute arising from or relating to these Terms of Service or our services shall first be addressed through good-faith negotiation. If the dispute cannot be resolved informally, it shall be resolved through binding arbitration in accordance with the rules of the American Arbitration Association.

The arbitration shall take place in the state of North Carolina. Each party shall bear its own costs, and the parties shall share equally the fees and expenses of the arbitrator.

You agree to resolve any disputes on an individual basis and waive any right to participate in a class action or class-wide arbitration.`,
    },
    {
      title: 'Governing Law',
      content: `These Terms of Service shall be governed by and construed in accordance with the laws of the State of North Carolina, without regard to its conflict of law principles.

Any legal action or proceeding arising under these terms shall be brought exclusively in the federal or state courts located in North Carolina, and the parties hereby consent to the personal jurisdiction and venue of such courts.`,
    },
    {
      title: 'Contact Information',
      content: `For questions, concerns, or notices regarding these Terms of Service, please contact:

Bad Credit R Us
Email: support@badcreditrus.com
Phone: +1 (343) 262-2451

We will respond to inquiries within a reasonable timeframe.`,
    },
  ]

  return (
    <main className="pt-28 pb-20 px-4">
      <div className="max-w-3xl mx-auto">
        <Reveal className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <Scales weight="fill" size={28} className="text-emerald-prime" />
            <span className="text-xs font-medium tracking-[0.15em] uppercase text-sage">Legal</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tighter text-cream mb-4">
            Terms of Service
          </h1>
          <p className="text-cream-muted text-sm">
            Effective date: {new Date().getFullYear()}-05-01
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="text-cream-muted text-base leading-relaxed mb-12 max-w-2xl">
            Please read these Terms of Service (&ldquo;Terms&rdquo;) carefully before using the Bad Credit R Us website or engaging our credit repair evaluation services. These Terms constitute a legally binding agreement between you and Bad Credit R Us.
          </p>
        </Reveal>

        <div className="flex flex-col gap-10">
          {sections.map((section, i) => (
            <Reveal key={section.title} delay={0.1 + i * 0.05}>
              <section>
                <h2 className="text-xl font-bold tracking-tight text-cream mb-3">
                  {i + 1}. {section.title}
                </h2>
                <div className="text-sm sm:text-base text-cream-muted leading-relaxed whitespace-pre-line">
                  {section.content}
                </div>
              </section>
            </Reveal>
          ))}
        </div>
      </div>
    </main>
  )
}
