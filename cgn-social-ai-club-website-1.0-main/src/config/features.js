// ═══════════════════════════════════════════════
// FEATURE TOGGLES
// ═══════════════════════════════════════════════

export const PROJECT_DETAILS_ENABLED = true;

// Modules adopted from the partner club's website. They stay hidden (no route,
// no navigation link) until the CGN content for them exists and the switch is set to true.
export const FEATURES = {
    introAnimation: true, // logo intro on the homepage (once per day); off = plain hero logo
    events: false,      // /events calendar, event articles
    articles: true,     // /projects/:slug long-form project pages (only projects with hasArticle: true)
    newsletter: false,  // /newsletter (needs a backend)
    linksPage: false,   // /links bio-link page
    alumni: false,      // alumni section on the team page
    cookieBanner: true,  // consent banner + footer link; gates the tools listed in OPTIONAL_SERVICES (utils/consent.js)
};

// Recruiting: homepage banner + pill, and the application button on /application.
// - bannerEnabled: shows the "apply now" banner and the pill above the hero logo.
// - applicationsOpen: master switch. false = the application page says applications are closed
//   and hides the application-form button, regardless of the date.
// - applicationsOpenAt: with applicationsOpen true, before this moment the site says
//   "applications open on …"; from then on it switches to "apply now" automatically.
export const RECRUITING = {
    bannerEnabled: false,
    applicationsOpen: false,
    applicationsOpenAt: '2026-10-01T00:00:00+02:00',
};

export const areApplicationsOpen = () => RECRUITING.applicationsOpen && Date.now() >= new Date(RECRUITING.applicationsOpenAt).getTime();
// 'open' | 'soon' (switched on, opening date not reached yet) | 'closed'
export const applicationsPhase = () => !RECRUITING.applicationsOpen ? 'closed' : areApplicationsOpen() ? 'open' : 'soon';

export const SITE_POPUP = {
    enabled: false,
    storageKey: 'site-popup-dismissed',
    delayMs: 5000,
    ariaLabel: 'Site announcement',
    dismissAriaLabel: 'Dismiss site announcement',
    badgeLogoSrc: '/assets/logos/DEPARTMENT-EVENTS.svg',
    badgeLogoAlt: 'Events Department',
    badgeLabel: 'Announcement',
    body: '',
    meta: '',
    ctaLabel: '',
    ctaHref: '',
};
