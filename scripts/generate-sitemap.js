#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports -- plain Node script run before the build */
// ============================================
// Generate public/sitemap.xml before the build.
// Add every new page to PAGES, with the files that make up its content.
// ============================================

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const repoRoot = path.join(__dirname, '..');
const outputPath = path.join(repoRoot, 'public', 'sitemap.xml');
const siteUrl = 'https://recruitmentlastdatetoapply.github.io';

/**
 * Date of the latest commit that touched any of the given files (ISO 8601 with offset),
 * so <lastmod> changes only when a page's own content changes, not on every deploy.
 * Falls back to now when git history is not available.
 */
function lastChanged(files, fallback) {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', ...files], {
      cwd: repoRoot,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    return out || fallback;
  } catch {
    return fallback;
  }
}

// Files whose changes mean the page's content changed. Layout, header and footer are left out on purpose.
const DATA = 'src/lib/recruitments.ts';
const TOOLS = [
  'src/components/recruitment/LastDateCountdown.tsx',
  'src/components/recruitment/KeyDatesTimeline.tsx',
  'src/components/recruitment/AgeOnCutoff.tsx',
  'src/components/recruitment/AtAGlance.tsx',
  'src/components/recruitment/PageTrail.tsx',
  'src/components/recruitment/ApplicationWindowBar.tsx',
  'src/components/recruitment/PriorityTracker.tsx',
];

const PAGES = [
  {
    path: '/',
    sources: [
      'src/app/page.tsx',
      'src/components/home/HomeDeadlines.tsx',
      'src/components/home/HomeInsights.tsx',
      DATA,
    ],
    changefreq: 'daily',
    priority: '1.0',
  },
  {
    path: '/sbi-rajbhasha-adhikari-last-date-2026/',
    sources: [
      'src/app/(sbi)/sbi-rajbhasha-adhikari-last-date-2026/page.tsx',
      'src/app/(sbi)/sbi-rajbhasha-adhikari-last-date-2026/content.tsx',
      'src/lib/sbi-extensions.ts',
      'public/images/how-to-check',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/exim-bank-mt-manager-last-date-2026/',
    sources: [
      'src/app/(exim)/exim-bank-mt-manager-last-date-2026/page.tsx',
      'src/app/(exim)/exim-bank-mt-manager-last-date-2026/content.tsx',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/punjab-sind-bank-so-recruitment-last-date-2026/',
    sources: [
      'src/app/(psb)/punjab-sind-bank-so-recruitment-last-date-2026/page.tsx',
      'src/app/(psb)/punjab-sind-bank-so-recruitment-last-date-2026/content.tsx',
      'public/images/how-to-check/punjab-sind-bank-so-recruitment-listing.jpg',
      'public/images/how-to-check/punjab-sind-bank-so-application-dates.jpg',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/uco-bank-cro-recruitment-last-date-2026/',
    sources: [
      'src/app/(uco)/uco-bank-cro-recruitment-last-date-2026/page.tsx',
      'src/app/(uco)/uco-bank-cro-recruitment-last-date-2026/content.tsx',
      'public/images/how-to-check/uco-bank-cro-careers-listing.jpg',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/rbi-grade-a-recruitment-last-date-2026/',
    sources: [
      'src/app/(rbi)/rbi-grade-a-recruitment-last-date-2026/page.tsx',
      'src/app/(rbi)/rbi-grade-a-recruitment-last-date-2026/content.tsx',
      'public/images/how-to-check/rbi-grade-a-vacancies-listing.jpg',
      'public/images/how-to-check/rbi-grade-a-application-dates.jpg',
      'public/images/how-to-check/rbi-grade-a-last-date-calendar-december-2026.png',
      'public/images/how-to-check/rbi-grade-a-2026-dates-timeline.png',
      'public/images/how-to-check/rbi-grade-a-deadlines-on-24-december-2026.png',
      'public/images/how-to-check/rbi-grade-a-application-fee-2026.png',
      'public/images/how-to-check/rbi-grade-a-age-on-cutoff-vs-last-date.png',
      'public/images/how-to-check/rbi-grade-a-steps-before-6pm.png',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/rbi-grade-a-syllabus-exam-pattern-2026/',
    sources: [
      'src/app/(rbi)/rbi-grade-a-syllabus-exam-pattern-2026/page.tsx',
      'src/app/(rbi)/rbi-grade-a-syllabus-exam-pattern-2026/content.ts',
      'src/app/(rbi)/rbi-grade-a-syllabus-exam-pattern-2026/MeritSymmetrySvg.tsx',
      'src/components/recruitment/PageTrail.tsx',
    ],
    changefreq: 'weekly',
    priority: '0.9',
  },
  {
    path: '/union-bank-of-india-cro-recruitment-last-date-2026/',
    sources: [
      'src/app/(union)/union-bank-of-india-cro-recruitment-last-date-2026/page.tsx',
      'src/app/(union)/union-bank-of-india-cro-recruitment-last-date-2026/content.tsx',
      'public/images/how-to-check/union-bank-cro-portal-card.jpg',
      'public/images/how-to-check/union-bank-cro-job-details.jpg',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/national-seeds-corporation-trainee-last-date-2026/',
    sources: [
      'src/app/(nsc)/national-seeds-corporation-trainee-last-date-2026/page.tsx',
      'src/app/(nsc)/national-seeds-corporation-trainee-last-date-2026/content.tsx',
      'public/images/how-to-check/nsc-trainee-current-vacancy.jpg',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/nlc-nurse-paramedics-recruitment-last-date-2026/',
    sources: [
      'src/app/(nlc)/nlc-nurse-paramedics-recruitment-last-date-2026/page.tsx',
      'src/app/(nlc)/nlc-nurse-paramedics-recruitment-last-date-2026/content.tsx',
      'public/images/how-to-check/nlc-nurse-paramedics-current-openings.jpg',
      'public/images/how-to-check/nlc-nurse-paramedics-portal-dates.jpg',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/how-we-check-dates/',
    sources: ['src/app/how-we-check-dates/page.tsx'],
    changefreq: 'monthly',
    priority: '0.6',
  },
  {
    path: '/ippb-cyber-security-expert-recruitment-last-date-2026/',
    sources: [
      'src/app/(ippb)/ippb-cyber-security-expert-recruitment-last-date-2026/page.tsx',
      'src/app/(ippb)/ippb-cyber-security-expert-recruitment-last-date-2026/content.tsx',
      'public/images/how-to-check/ippb-cyber-security-current-openings.jpg',
      'public/images/how-to-check/ippb-cyber-security-application-dates.jpg',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/indian-coast-guard-assistant-commandant-recruitment-last-date-2026/',
    sources: [
      'src/app/(icg)/indian-coast-guard-assistant-commandant-recruitment-last-date-2026/page.tsx',
      'src/app/(icg)/indian-coast-guard-assistant-commandant-recruitment-last-date-2026/content.tsx',
      'public/images/how-to-check/icg-assistant-commandant-employment-news.jpg',
      'public/images/how-to-check/icg-assistant-commandant-upcoming-list.jpg',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/rcf-technician-trainee-equipment-attendant-recruitment-last-date-2026/',
    sources: [
      'src/app/(rcf)/rcf-technician-trainee-equipment-attendant-recruitment-last-date-2026/page.tsx',
      'src/app/(rcf)/rcf-technician-trainee-equipment-attendant-recruitment-last-date-2026/content.tsx',
      'public/images/how-to-check/rcf-unionised-56-posts-card.jpg',
      'public/images/how-to-check/rcf-unionised-81-posts-card.jpg',
      'public/images/how-to-check/rcf-unionised-ibps-dates.jpg',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/jk-bank-apprentice-recruitment-last-date-2026/',
    sources: [
      'src/app/(jkb)/jk-bank-apprentice-recruitment-last-date-2026/page.tsx',
      'src/app/(jkb)/jk-bank-apprentice-recruitment-last-date-2026/content.tsx',
      'public/images/how-to-check/jkb-apprentice-careers-filter.jpg',
      'public/images/how-to-check/jkb-apprentice-annexure-b-dates.jpg',
      'public/images/how-to-check/jkb-apprentice-step-a-step-b.jpg',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/bank-of-baroda-contract-recruitment-last-date-2026/',
    sources: [
      'src/app/(bob)/bank-of-baroda-contract-recruitment-last-date-2026/page.tsx',
      'src/app/(bob)/bank-of-baroda-contract-recruitment-last-date-2026/content.tsx',
      'public/images/how-to-check/bank-of-baroda-contract-careers-cards.jpg',
      'public/images/how-to-check/bank-of-baroda-contract-last-date.jpg',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/bank-of-baroda-ai-engineer-recruitment-last-date-2026/',
    sources: [
      'src/app/(bob)/bank-of-baroda-ai-engineer-recruitment-last-date-2026/page.tsx',
      'src/app/(bob)/bank-of-baroda-ai-engineer-recruitment-last-date-2026/content.tsx',
      'public/images/how-to-check/bob-ai-engineer-know-more-page.jpg',
      'public/images/how-to-check/bob-ai-engineer-unfilled-footnote.jpg',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/upsc-cds-1-recruitment-last-date-2027/',
    sources: [
      'src/app/(upsc)/upsc-cds-1-recruitment-last-date-2027/page.tsx',
      'src/app/(upsc)/upsc-cds-1-recruitment-last-date-2027/content.tsx',
      'public/images/how-to-check/upsc-cds-1-2027-notification-table.jpg',
      'public/images/how-to-check/upsc-cds-1-2027-upsconline-dates.jpg',
      'src/components/recruitment/BirthWindowCheck.tsx',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/upsc-nda-na-1-recruitment-last-date-2027/',
    sources: [
      'src/app/(upsc)/upsc-nda-na-1-recruitment-last-date-2027/page.tsx',
      'src/app/(upsc)/upsc-nda-na-1-recruitment-last-date-2027/content.tsx',
      'public/images/how-to-check/upsc-nda-1-2027-notification-row.jpg',
      'public/images/how-to-check/upsc-nda-1-2027-upsconline-row.jpg',
      'src/components/recruitment/BirthWindowCheck.tsx',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/ssc-grade-c-stenographer-ldce-recruitment-last-date-2026/',
    sources: [
      'src/app/(ssc)/ssc-grade-c-stenographer-ldce-recruitment-last-date-2026/page.tsx',
      'src/app/(ssc)/ssc-grade-c-stenographer-ldce-recruitment-last-date-2026/content.tsx',
      'public/images/how-to-check/ssc-steno-c-ldce-2026-notice-board.jpg',
      'public/images/how-to-check/ssc-steno-c-ldce-2026-corrigendum-dates.jpg',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/esic-imo-grade-2-recruitment-last-date-2027/',
    sources: [
      'src/app/(esic)/esic-imo-grade-2-recruitment-last-date-2027/page.tsx',
      'src/app/(esic)/esic-imo-grade-2-recruitment-last-date-2027/content.tsx',
      'public/images/how-to-check/esic-imo-gr2-cmse-2025-recruitments-row.jpg',
      'public/images/how-to-check/esic-imo-gr2-cmse-2025-advert-page1.jpg',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/bel-senior-assistant-engineer-recruitment-last-date-2026/',
    sources: [
      'src/app/(bel)/bel-senior-assistant-engineer-recruitment-last-date-2026/page.tsx',
      'src/app/(bel)/bel-senior-assistant-engineer-recruitment-last-date-2026/content.tsx',
      'public/images/how-to-check/bel-milcom-sae-ft-2026-careers-rows.jpg',
      'public/images/how-to-check/bel-milcom-sae-ft-2026-portal-last-date.jpg',
      'public/images/how-to-check/bel-milcom-sae-ft-2026-schedule-page.jpg',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/ipa-alhw-junior-engineer-recruitment-last-date-2027/',
    sources: [
      'src/app/(ipa)/ipa-alhw-junior-engineer-recruitment-last-date-2027/page.tsx',
      'src/app/(ipa)/ipa-alhw-junior-engineer-recruitment-last-date-2027/content.tsx',
      'public/images/how-to-check/ipa-alhw-je-2026-current-openings.jpg',
      'public/images/how-to-check/ipa-alhw-je-2026-portal-schedule.jpg',
      'public/images/how-to-check/ipa-alhw-je-2026-advert-dates.jpg',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/midhani-recruitment-last-date-2027/',
    sources: [
      'src/app/(midhani)/midhani-recruitment-last-date-2027/page.tsx',
      'src/app/(midhani)/midhani-recruitment-last-date-2027/content.tsx',
      'public/images/how-to-check/midhani-srd-2026-careers-row.jpg',
      'public/images/how-to-check/midhani-srd-2026-advert-reach-by.jpg',
      'public/images/how-to-check/midhani-srd-2026-advert-cutoff.jpg',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/itat-member-recruitment-last-date-2026/',
    sources: [
      'src/app/(itat)/itat-member-recruitment-last-date-2026/page.tsx',
      'src/app/(itat)/itat-member-recruitment-last-date-2026/content.tsx',
      'public/images/how-to-check/itat-member-2026-recruitment-news.jpg',
      'public/images/how-to-check/itat-member-2026-limbs-portal.jpg',
      'public/images/how-to-check/itat-member-2026-circular-para5.jpg',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/aiesl-aviation-technician-recruitment-last-date-2026/',
    sources: [
      'src/app/(aiesl)/aiesl-aviation-technician-recruitment-last-date-2026/page.tsx',
      'src/app/(aiesl)/aiesl-aviation-technician-recruitment-last-date-2026/content.tsx',
      'public/images/how-to-check/aiesl-aviation-technician-2026-careers-row.jpg',
      'public/images/how-to-check/aiesl-aviation-technician-2026-notice-page5.jpg',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/moef-ifs-deputation-recruitment-last-date-2027/',
    sources: [
      'src/app/(moef)/moef-ifs-deputation-recruitment-last-date-2027/page.tsx',
      'src/app/(moef)/moef-ifs-deputation-recruitment-last-date-2027/content.tsx',
      'public/images/how-to-check/moef-ifs-css-2027-active-row.jpg',
      'public/images/how-to-check/moef-ifs-css-2027-extension-letter.jpg',
      'public/images/how-to-check/moef-ifs-css-2027-archive-row.jpg',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/bel-ghaziabad-trainee-engineer-recruitment-last-date-2026/',
    sources: [
      'src/app/(bel)/bel-ghaziabad-trainee-engineer-recruitment-last-date-2026/page.tsx',
      'src/app/(bel)/bel-ghaziabad-trainee-engineer-recruitment-last-date-2026/content.tsx',
      'public/images/how-to-check/bel-gzb-te-to-2026-notification-row.jpg',
      'public/images/how-to-check/bel-gzb-te-to-2026-schedule.jpg',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/balmer-lawrie-fixed-term-recruitment-last-date-2026/',
    sources: [
      'src/app/(balmer-lawrie)/balmer-lawrie-fixed-term-recruitment-last-date-2026/page.tsx',
      'src/app/(balmer-lawrie)/balmer-lawrie-fixed-term-recruitment-last-date-2026/content.tsx',
      'public/images/how-to-check/balmer-lawrie-ftc-2026-openings-row.jpg',
      'public/images/how-to-check/balmer-lawrie-ftc-2026-how-to-apply.jpg',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/npl-mts-recruitment-last-date-2026/',
    sources: [
      'src/app/(npl)/npl-mts-recruitment-last-date-2026/page.tsx',
      'src/app/(npl)/npl-mts-recruitment-last-date-2026/content.tsx',
      'public/images/how-to-check/npl-mts-2026-careers-rows.jpg',
      'public/images/how-to-check/npl-mts-2026-how-to-apply.jpg',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/crpf-asi-steno-hc-ministerial-compassionate-recruitment-last-date-2027/',
    sources: [
      'src/app/(crpf)/crpf-asi-steno-hc-ministerial-compassionate-recruitment-last-date-2027/page.tsx',
      'src/app/(crpf)/crpf-asi-steno-hc-ministerial-compassionate-recruitment-last-date-2027/content.tsx',
      'public/images/how-to-check/crpf-asi-steno-hc-min-2026-listing.jpg',
      'public/images/how-to-check/crpf-asi-steno-hc-min-2026-notice-p1.jpg',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/bel-up-112-recruitment-last-date-2026/',
    sources: [
      'src/app/(bel)/bel-up-112-recruitment-last-date-2026/page.tsx',
      'src/app/(bel)/bel-up-112-recruitment-last-date-2026/content.tsx',
      'public/images/how-to-check/bel-up112-hlsscb-2026-notification-row.jpg',
      'public/images/how-to-check/bel-up112-hlsscb-2026-schedule.jpg',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/indian-army-sports-quota-recruitment-last-date-2026/',
    sources: [
      'src/app/(army)/indian-army-sports-quota-recruitment-last-date-2026/page.tsx',
      'src/app/(army)/indian-army-sports-quota-recruitment-last-date-2026/content.tsx',
      'public/images/how-to-check/army-sports-07-2026-notice-p3.jpg',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/iffco-management-trainee-fa-recruitment-last-date-2026/',
    sources: [
      'src/app/(iffco)/iffco-management-trainee-fa-recruitment-last-date-2026/page.tsx',
      'src/app/(iffco)/iffco-management-trainee-fa-recruitment-last-date-2026/content.tsx',
      'public/images/how-to-check/iffco-mt-fa-2026-careers-row.jpg',
      'public/images/how-to-check/iffco-mt-fa-2026-how-to-apply.jpg',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/upsc-assistant-legislative-counsel-recruitment-last-date-2027/',
    sources: [
      'src/app/(upsc)/upsc-assistant-legislative-counsel-recruitment-last-date-2027/page.tsx',
      'src/app/(upsc)/upsc-assistant-legislative-counsel-recruitment-last-date-2027/content.tsx',
      'public/images/how-to-check/upsc-advt-15-2026-advertisements-row.jpg',
      'public/images/how-to-check/upsc-advt-15-2026-portal-notices.jpg',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/echs-bhubaneswar-recruitment-last-date-2026/',
    sources: [
      'src/app/(echs)/echs-bhubaneswar-recruitment-last-date-2026/page.tsx',
      'src/app/(echs)/echs-bhubaneswar-recruitment-last-date-2026/content.tsx',
      'public/images/how-to-check/echs-bhubaneswar-2026-advertisement-row.jpg',
      'public/images/how-to-check/echs-bhubaneswar-2026-notice-para3.jpg',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/cbri-project-staff-recruitment-last-date-2026/',
    sources: [
      'src/app/(cbri)/cbri-project-staff-recruitment-last-date-2026/page.tsx',
      'src/app/(cbri)/cbri-project-staff-recruitment-last-date-2026/content.tsx',
      'public/images/how-to-check/cbri-ps-07-2026-recruitments-row.jpg',
      'public/images/how-to-check/cbri-ps-07-2026-advt-page5.jpg',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/rlbcau-recruitment-last-date-2026/',
    sources: [
      'src/app/(rlbcau)/rlbcau-recruitment-last-date-2026/page.tsx',
      'src/app/(rlbcau)/rlbcau-recruitment-last-date-2026/content.tsx',
      'public/images/how-to-check/rlbcau-09-2026-regular-row.jpg',
      'public/images/how-to-check/rlbcau-09-2026-advt-page1.jpg',
      'public/images/how-to-check/rlbcau-09-2026-last-dates-timeline.png',
      'public/images/how-to-check/rlbcau-09-2026-gap-week.png',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/bank-of-maharashtra-generalist-officer-recruitment-last-date-2026/',
    sources: [
      'src/app/(bom)/bank-of-maharashtra-generalist-officer-recruitment-last-date-2026/page.tsx',
      'src/app/(bom)/bank-of-maharashtra-generalist-officer-recruitment-last-date-2026/content.tsx',
      'public/images/how-to-check/bom-generalist-officer-2026-27-listing.jpg',
      'public/images/how-to-check/bom-generalist-officer-2026-27-dates-p14.jpg',
      'public/images/how-to-check/bom-generalist-officer-2025-vs-2026-timeline.png',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/upsc-cbi-dsp-ldce-recruitment-last-date-2027/',
    sources: [
      'src/app/(upsc)/upsc-cbi-dsp-ldce-recruitment-last-date-2027/page.tsx',
      'src/app/(upsc)/upsc-cbi-dsp-ldce-recruitment-last-date-2027/content.tsx',
      'public/images/how-to-check/upsc-cbi-dsp-ldce-2027-exam-page.jpg',
      'public/images/how-to-check/upsc-cbi-dsp-ldce-2027-notice-p4.jpg',
      'public/images/how-to-check/upsc-cbi-dsp-ldce-2027-deadline-timeline.png',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/indian-navy-10-2-btech-cadet-entry-recruitment-last-date-2027/',
    sources: [
      'src/app/(navy)/indian-navy-10-2-btech-cadet-entry-recruitment-last-date-2027/page.tsx',
      'src/app/(navy)/indian-navy-10-2-btech-cadet-entry-recruitment-last-date-2027/content.tsx',
      'public/images/how-to-check/navy-btech-jul-2027-events.jpg',
      'public/images/how-to-check/navy-btech-jul-2027-advert-dates.jpg',
      'public/images/how-to-check/navy-btech-jan-vs-jul-2027.png',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/gssc-mts-recruitment-last-date-2026/',
    sources: [
      'src/app/(gssc)/gssc-mts-recruitment-last-date-2026/page.tsx',
      'src/app/(gssc)/gssc-mts-recruitment-last-date-2026/content.tsx',
      'public/images/how-to-check/gssc-advt5-2026-advertisements-list.jpg',
      'public/images/how-to-check/gssc-advt5-2026-portal-dates.jpg',
      'public/images/how-to-check/gssc-advert-windows-2025-2026.png',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/rrc-er-act-apprentice-recruitment-last-date-2026/',
    sources: [
      'src/app/(rrc-er)/rrc-er-act-apprentice-recruitment-last-date-2026/page.tsx',
      'src/app/(rrc-er)/rrc-er-act-apprentice-recruitment-last-date-2026/content.tsx',
      'public/images/how-to-check/rrc-er-act-apprentice-2026-27-window.png',
      'public/images/how-to-check/rrc-er-act-apprentice-2026-27-schedule.jpg',
      'public/images/how-to-check/rrc-er-act-apprentice-2026-27-notice-board.jpg',
      'public/images/how-to-check/rrc-er-act-apprentice-2025-26-link-row.jpg',
      'public/images/how-to-check/rrc-er-apprentice-slots-by-unit-2025-vs-2026.png',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/pspcl-clerk-recruitment-last-date-2026/',
    sources: [
      'src/app/(pspcl)/pspcl-clerk-recruitment-last-date-2026/page.tsx',
      'src/app/(pspcl)/pspcl-clerk-recruitment-last-date-2026/content.ts',
      'src/app/(pspcl)/pspcl-clerk-recruitment-last-date-2026/PspclTimelineSvg.tsx',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/ntpc-assistant-officer-corporate-communication-last-date-2027/',
    sources: [
      'src/app/(ntpc)/ntpc-assistant-officer-corporate-communication-last-date-2027/page.tsx',
      'src/app/(ntpc)/ntpc-assistant-officer-corporate-communication-last-date-2027/content.ts',
      'src/app/(ntpc)/ntpc-assistant-officer-corporate-communication-last-date-2027/NtpcTimelineSvg.tsx',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  { path: '/about/', sources: ['src/app/about/page.tsx'], changefreq: 'monthly', priority: '0.6' },
  {
    path: '/author/supraja/',
    sources: ['src/app/author/[slug]/page.tsx', 'src/lib/config.ts', DATA],
    changefreq: 'weekly',
    priority: '0.6',
  },
  { path: '/privacy-policy/', sources: ['src/app/privacy-policy/page.tsx'], changefreq: 'yearly', priority: '0.3' },
  { path: '/terms/', sources: ['src/app/terms/page.tsx'], changefreq: 'yearly', priority: '0.3' },
];

function generateSitemap() {
  const now = new Date().toISOString();
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.map(
  (p) => `  <url>
    <loc>${siteUrl}${p.path}</loc>
    <lastmod>${lastChanged(p.sources, now)}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`,
).join('\n')}
</urlset>
`;
  fs.writeFileSync(outputPath, xml);
  console.log(`Sitemap generated: ${PAGES.length} URLs -> public/sitemap.xml`);
}

generateSitemap();
