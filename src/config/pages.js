// Navigation + the small per-page differences that existed in the original HTML files
// (page title, header text, a few class names). Kept 1:1 so every page looks as before.

export const NAV = [
  { path: '/', label: 'Home' },
  { path: '/certifications', label: 'Certifications' },
  { path: '/skills', label: 'Skills' },
  { path: '/experience', label: 'Experience' },
  { path: '/projects', label: 'Projects' },
  { path: '/contact', label: 'Contact' },
];

// Shared by every page except Certifications
const modern = {
  headerClass: 'border-bottom border-secondary border-opacity-25',
  hamburgerClass: 'btn btn-outline-secondary me-2 d-md-none',
  toggleClass: 'btn btn-sm btn-outline-secondary',
  offcanvasClass: 'offcanvas offcanvas-start bg-body text-body',
  offcanvasStyle: { zIndex: 1045 },
  offcanvasTitleClass: 'offcanvas-title fw-bold',
  offcanvasNavClass: 'nav flex-column gap-2 fs-5',
  desktopLinkClass: 'text-decoration-none',
  desktopLastHasMargin: false,
  highlightOffcanvasActive: true,
  canvasZIndex: 1,
};

// The original certifications.html had its own (older) header markup
const certs = {
  headerClass: undefined,
  hamburgerClass: 'btn btn-outline-light me-2 d-md-none',
  toggleClass: undefined,
  offcanvasClass: 'offcanvas offcanvas-start',
  offcanvasStyle: undefined,
  offcanvasTitleClass: 'offcanvas-title',
  offcanvasNavClass: 'nav flex-column',
  desktopLinkClass: '',
  desktopLastHasMargin: true,
  highlightOffcanvasActive: false,
  canvasZIndex: 0,
  offcanvasLinkClass: 'nav-link',
};

const pageConfigs = {
  '/': {
    ...modern,
    key: 'home',
    title: 'Portfolio - Home',
    h1: 'SANJAY A.K',
    h1Class: 'm-0 h3 fw-bold',
    offcanvasLinkClass: 'nav-link py-2 ps-0 text-reset',
  },
  '/certifications': {
    ...certs,
    key: 'certifications',
    title: 'Certifications & Achievements',
    h1: 'CERTIFICATIONS & ACHIEVEMENTS',
    h1Class: 'm-0',
  },
  '/skills': {
    ...modern,
    key: 'skills',
    title: 'Skills',
    h1: 'SKILLS',
    h1Class: 'm-0 h3 fw-bold',
    offcanvasLinkClass: 'nav-link py-2 ps-0',
  },
  '/experience': {
    ...modern,
    key: 'experience',
    title: 'Work Experience',
    h1: 'EXPERIENCE',
    h1Class: 'm-0 h3 fw-bold uppercase tracking-wider',
    offcanvasLinkClass: 'nav-link py-2 ps-0',
  },
  '/projects': {
    ...modern,
    key: 'projects',
    title: 'Projects - SANJAY A.K',
    h1: 'PROJECTS',
    h1Class: 'm-0 h3 fw-bold uppercase tracking-wider',
    offcanvasLinkClass: 'nav-link py-2 ps-0 text-decoration-none',
  },
  '/contact': {
    ...modern,
    key: 'contact',
    title: 'Contact',
    h1: 'CONTACT',
    h1Class: 'm-0 h3 fw-bold',
    offcanvasLinkClass: 'nav-link py-2 ps-0',
  },
};

export const getPageConfig = (pathname) => pageConfigs[pathname] || pageConfigs['/'];
