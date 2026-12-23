import { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import RelatedAside from '@/components/RelatedAside';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Read the terms and conditions for using the Recruitment Last Date To Apply website.',
  alternates: { canonical: `${siteConfig.url}/terms/` },
};

const WRAP = 'max-w-[1120px] mx-auto px-4 sm:px-5';
const CARD = 'scroll-mt-[84px] rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:px-10 sm:py-7';
const H2 = 'text-xl sm:text-2xl font-bold text-gray-900';
const P = 'mt-3 text-gray-800 leading-relaxed max-w-[72ch]';
const A = 'text-blue-700 underline';

export default function TermsPage() {
  return (
    <>
      <article className="pb-6">
        <div className="border-b border-gray-200 bg-gradient-to-b from-slate-50 to-white">
          <div className={`${WRAP} pt-4 pb-6 sm:pt-5 sm:pb-7`}>
            <Breadcrumb items={[{ name: 'Home', url: '/' }, { name: 'Terms of Service', url: '/terms/' }]} />
            <h1 className="mt-1 text-[1.75rem] sm:text-[2.25rem] font-extrabold leading-[1.14] tracking-tight text-gray-900">
              Terms of Service
            </h1>
            <p className="mt-4 rounded-xl border border-gray-200 border-l-4 border-l-blue-700 bg-white p-4 sm:p-5 text-[1.03rem] leading-[1.68] text-gray-900 max-w-[72ch]">
              Using Recruitment Last Date To Apply means accepting these terms. All dates are verified against official
              notices but provided &ldquo;as is&rdquo; for guidance only—the recruiting organisation’s official notice is
              always the final word. Content may be read and linked personally, outbound sites carry their own policies,
              and these terms are governed by the laws of India.
            </p>
            <nav data-shared="nav" aria-label="On this page" className="mt-5 rounded-xl border border-gray-200 bg-white px-4 py-3">
              <ul className="flex flex-wrap gap-2 text-xs sm:text-sm">
                {[
                  ['acceptance', 'Acceptance'],
                  ['content', 'Use of content'],
                  ['conduct', 'User conduct'],
                  ['disclaimer', 'Disclaimer'],
                  ['liability', 'Liability'],
                  ['links', 'External links'],
                  ['law', 'Governing law'],
                  ['contact', 'Contact'],
                ].map(([id, label]) => (
                  <li key={id}>
                    <a href={`#${id}`} className="inline-flex min-h-[32px] items-center rounded-full border border-gray-200 bg-gray-50 px-3 font-medium text-gray-800 hover:bg-blue-50">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <p className="mt-3 px-1 text-xs text-gray-600">Last updated: 3 Dec 2026</p>
          </div>
        </div>

        <div className={`${WRAP} mt-6 space-y-6`}>
          <section id="acceptance" className={CARD}>
            <h2 className={H2}>1. Acceptance of Terms</h2>
            <p className={P}>By accessing and using Recruitment Last Date To Apply, you accept and agree to be bound by these terms and conditions.</p>
          </section>
          <section id="content" className={CARD}>
            <h2 className={H2}>2. Use of Content</h2>
            <p className={P}>All content on this website is protected by copyright. You may read, share, and link to our pages for personal, non-commercial use. Reproduction or redistribution of our content without permission is prohibited.</p>
          </section>
          <section id="conduct" className={CARD}>
            <h2 className={H2}>3. User Conduct</h2>
            <p className={P}>You agree not to misuse our website, including but not limited to: attempting to gain unauthorized access, distributing malware, or engaging in any activity that disrupts our services.</p>
          </section>
          <section id="disclaimer" className={CARD}>
            <h2 className={H2}>4. Disclaimer</h2>
            <p className={P}>Dates are checked against official notices, but the information on this website is provided &ldquo;as is&rdquo; for guidance. The official notice of the recruiting organisation is always the final word; check it before you apply.</p>
          </section>
          <section id="liability" className={CARD}>
            <h2 className={H2}>5. Limitation of Liability</h2>
            <p className={P}>Recruitment Last Date To Apply shall not be liable for any direct, indirect, incidental, or consequential damages arising from your use of this website.</p>
          </section>
          <section id="links" className={CARD}>
            <h2 className={H2}>6. External Links and Advertising</h2>
            <p className={P}>Our website links to official recruitment sites and may show ads from Google AdSense. We are not responsible for the content or privacy practices of those sites or advertisers, and an ad is never an endorsement. See the <Link className={A} href="/privacy-policy/">Privacy Policy</Link> for how ad cookies work.</p>
          </section>
          <section id="modifications" className={CARD}>
            <h2 className={H2}>7. Modifications</h2>
            <p className={P}>We reserve the right to modify these terms at any time. Continued use of the website constitutes acceptance of modified terms.</p>
          </section>
          <section id="law" className={CARD}>
            <h2 className={H2}>8. Governing Law</h2>
            <p className={P}>These terms are governed by the laws of India.</p>
          </section>
          <section id="contact" className={CARD}>
            <h2 className={H2}>9. Contact</h2>
            <p className={P}>For questions about these terms, email suprajaprakash16@gmail.com.</p>
          </section>
        </div>
      </article>
      <RelatedAside />
    </>
  );
}
