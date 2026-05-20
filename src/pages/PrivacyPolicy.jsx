import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ShieldCheck } from '@phosphor-icons/react'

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

export default function PrivacyPolicy() {
  const sections = [
    {
      title: 'Information We Collect',
      content: `When you submit a private evaluation request through our website, we collect the personal information you provide, including your full name, email address, phone number, and details about the credit items you want reviewed.

We may also collect technical information automatically when you visit our site, including your IP address, browser type, device information, and pages visited. This information is used solely for site analytics and security purposes.`,
    },
    {
      title: 'How We Use Your Information',
      content: `The information you provide is used exclusively for the following purposes:

• To evaluate your credit repair needs and provide the services you request
• To communicate with you about your evaluation, case progress, and service updates
• To respond to your inquiries and support requests
• To improve our website and service delivery
• To comply with legal obligations and enforce our terms of service

We do not sell, rent, or trade your personal information to third parties for marketing purposes.`,
    },
    {
      title: 'Information Sharing',
      content: `We may share your information only in the following limited circumstances:

• With credit bureaus and reporting agencies as necessary to perform credit repair services on your behalf
• With service providers who assist us in operating our website and business, subject to confidentiality agreements
• When required by law, court order, or government regulation
• To protect our rights, property, or safety, or that of our clients or the public

Any third-party service providers we engage are contractually bound to protect your information and use it only for the specific services we request.`,
    },
    {
      title: 'Data Security',
      content: `We implement industry-standard security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. These measures include:

• Encrypted data transmission (SSL/TLS)
• Secure server infrastructure
• Access controls and authentication requirements
• Regular security assessments and monitoring

However, no method of electronic storage or transmission is 100% secure. While we strive to protect your personal information, we cannot guarantee its absolute security.`,
    },
    {
      title: 'Data Retention',
      content: `We retain your personal information only for as long as necessary to fulfill the purposes for which it was collected, or as required by applicable law. When your information is no longer needed, we securely delete or anonymize it.

Client files and evaluation records are retained for the duration of the client relationship plus a reasonable period thereafter for legal and compliance purposes.`,
    },
    {
      title: 'Your Rights',
      content: `Depending on your jurisdiction, you may have the following rights regarding your personal information:

• The right to access the personal data we hold about you
• The right to request correction of inaccurate information
• The right to request deletion of your data
• The right to restrict or object to processing
• The right to data portability
• The right to withdraw consent at any time

To exercise any of these rights, contact us at support@badcreditrus.com. We will respond to your request within the timeframe required by applicable law.`,
    },
    {
      title: 'Cookies and Tracking',
      content: `Our website may use cookies and similar tracking technologies to enhance your browsing experience and collect analytics data. Cookies are small text files stored on your device that help us understand how visitors interact with our site.

You can control cookie preferences through your browser settings. Disabling cookies may affect certain features of our website. We do not use cookies to track you across third-party websites for advertising purposes.`,
    },
    {
      title: 'Children\'s Privacy',
      content: `Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If we become aware that a child under 18 has provided us with personal information, we will take steps to delete such information promptly.`,
    },
    {
      title: 'Changes to This Policy',
      content: `We may update this Privacy Policy from time to time to reflect changes in our practices, technology, legal requirements, or other factors. When we make changes, we will update the "Last Updated" date at the bottom of this page.

We encourage you to review this policy periodically. Continued use of our services after any changes constitutes your acceptance of the updated policy.`,
    },
    {
      title: 'Contact Us',
      content: `If you have questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:

Email: support@badcreditrus.com
Phone: +1 (343) 262-2451

We are committed to addressing your privacy concerns and will respond to inquiries promptly.`,
    },
  ]

  return (
    <main className="pt-28 pb-20 px-4">
      <div className="max-w-3xl mx-auto">
        <Reveal className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <ShieldCheck weight="fill" size={28} className="text-emerald-prime" />
            <span className="text-xs font-medium tracking-[0.15em] uppercase text-sage">Legal</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tighter text-cream mb-4">
            Privacy Policy
          </h1>
          <p className="text-cream-muted text-sm">
            Last updated: {new Date().getFullYear()}-05-01
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="text-cream-muted text-base leading-relaxed mb-12 max-w-2xl">
            Bad Credit R Us (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our credit repair evaluation services.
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
