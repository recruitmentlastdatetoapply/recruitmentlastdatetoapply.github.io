import { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import RelatedAside from '@/components/RelatedAside';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'What Recruitment Last Date To Apply collects (nothing today), how Google ads and their cookies will work if ads are shown, and how to opt out.',
  alternates: { canonical: `${siteConfig.url}/privacy-policy/` },
};

const WRAP = 'max-w-[1120px] mx-auto px-4 sm:px-5';
const CARD = 'scroll-mt-[84px] rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:px-10 sm:py-7';
const H2 = 'text-xl sm:text-2xl font-bold text-gray-900';
const P = 'mt-3 text-gray-800 leading-relaxed max-w-[72ch]';
const A = 'text-blue-700 underline';

export default function PrivacyPolicyPage() {
  return (
    <>
      <article className="pb-6">
        <div className="border-b border-gray-200 bg-gradient-to-b from-slate-50 to-white">
          <div className={`${WRAP} pt-4 pb-6 sm:pt-5 sm:pb-7`}>
            <Breadcrumb items={[{ name: 'Home', url: '/' }, { name: 'Privacy Policy', url: '/privacy-policy/' }]} />
            <h1 className="mt-1 text-[1.75rem] sm:text-[2.25rem] font-extrabold leading-[1.14] tracking-tight text-gray-900">
              Privacy Policy
            </h1>
            <p className="mt-4 rounded-xl border border-gray-200 border-l-4 border-l-blue-700 bg-white p-4 sm:p-5 text-[1.03rem] leading-[1.68] text-gray-900 max-w-[72ch]">
              Recruitment Last Date To Apply collects no personal data today: there are no accounts, sign-up forms,
              comments, analytics, or cookies. Countdowns, age checks, and date planners run solely in your browser.
              This policy explains GitHub Pages hosting logs, outbound official links, public issue reports, email
              replies, and potential future Google AdSense cookies.
            </p>
            <nav data-shared="nav" aria-label="On this page" className="mt-5 rounded-xl border border-gray-200 bg-white px-4 py-3">
              <ul className="flex flex-wrap gap-2 text-xs sm:text-sm">
                {[
                  ['collect', 'What we collect'],
                  ['hosting', 'Hosting'],
                  ['links', 'Outbound links'],
                  ['reports', 'Issue reports'],
                  ['email', 'Email'],
                  ['ads', 'AdSense'],
                  ['changes', 'Changes'],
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
          <section id="collect" className={CARD}>
            <h2 className={H2}>1. What we collect</h2>
            <p className={P}>Nothing about you. This site has no accounts, sign-up forms, newsletter, comments or analytics. Today it shows no ads and sets no cookies. Tools such as the countdown, the age check and the date planner run only in your browser; what you type into them is never sent to us.</p>
          </section>
          <section id="hosting" className={CARD}>
            <h2 className={H2}>2. Hosting</h2>
            <p className={P}>The site is hosted on GitHub Pages. Like any web host, GitHub may keep basic technical logs (such as IP addresses) to run and protect its service, under GitHub’s own privacy statement.</p>
          </section>
          <section id="links" className={CARD}>
            <h2 className={H2}>3. Links you choose to open</h2>
            <p className={P}>“Remind me” buttons open Google Calendar, and listing links open official recruitment websites. Those sites have their own privacy policies. We never see what you add to your calendar.</p>
          </section>
          <section id="reports" className={CARD}>
            <h2 className={H2}>4. Reporting a wrong date</h2>
            <p className={P}>Reports are made as public GitHub issues. Whatever you write there, and your GitHub username, are visible to anyone. Do not include personal details you want to keep private.</p>
          </section>
          <section id="email" className={CARD}>
            <h2 className={H2}>5. Email</h2>
            <p className={P}>If you email suprajaprakash16@gmail.com, your message and address are used only to reply and to correct the site. They are not shared or added to any list.</p>
          </section>
          <section id="ads" className={CARD}>
            <h2 className={H2}>6. Advertising (Google AdSense)</h2>
            <p className={P}>We have applied to show ads from Google AdSense to cover the cost of checking dates. No ads run yet. If ads are added, this is how they work:</p>
            <ul className="mt-3 list-disc pl-5 space-y-1.5 text-gray-800 leading-relaxed max-w-[72ch]">
              <li>Third-party vendors, including Google, use cookies to serve ads based on your earlier visits to this site or to other websites.</li>
              <li>Google’s use of advertising cookies lets it and its partners serve ads to you based on your visits to this site and/or other sites on the internet.</li>
              <li>You can opt out of personalised advertising in Google’s <a className={A} href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Ads Settings</a>, or opt out of some third-party vendors’ cookies at <a className={A} href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">aboutads.info</a>.</li>
              <li>Where the law requires your consent, such as for visitors from the EEA, the UK or Switzerland, you will be asked before ad cookies are used.</li>
              <li>Google explains how it uses information from sites that show its ads in <a className={A} href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">How Google uses information from sites or apps that use its services</a>.</li>
            </ul>
            <p className={P}>Ads never decide which recruitments we list or what dates we show.</p>
          </section>
          <section id="changes" className={CARD}>
            <h2 className={H2}>7. Changes to this policy</h2>
            <p className={P}>If the site starts collecting anything, or ads go live, this page is updated first and the date above changes. See also our <Link href="/terms/" className={A}>Terms of Service</Link>.</p>
          </section>
        </div>
      </article>
      <RelatedAside />
    </>
  );
}
