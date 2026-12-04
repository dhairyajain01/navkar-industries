import { COMPANY_INFO } from '../data/products';

export const HOME_SEO = {
  title: 'Navkar Industries | Industrial Minerals Manufacturer & Supplier in Udaipur, India',
  description:
    'Navkar Industries (Est. 2009, Udaipur) — along with Adinath Industries, Asmita Microns & Arham Industries — is a leading manufacturer and pan-India supplier of Soapstone, Dolomite, Calcite, Quartz Powder & Granules, and Black Silica Sand.',
  canonical: `${COMPANY_INFO.domain}/`,
};

export const LOCATION_SEO = {
  title: 'Industrial Mineral Manufacturing Plant in Udaipur, Rajasthan | Navkar Industries',
  description:
    'Visit Navkar Industries in Udaipur, Rajasthan (185 J Block, Hiran Magri Sector-14, Goverdhan Vilas). Manufacturer & wholesale supplier of industrial minerals across Rajasthan and India.',
  canonical: `${COMPANY_INFO.domain}/udaipur-manufacturing-plant`,
};

export function navigateTo(path) {
  if (typeof window === 'undefined') return;
  const [pathname, hash] = path.split('#');
  const targetPath = pathname || '/';

  if (window.location.pathname !== targetPath) {
    window.history.pushState({}, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
  } else if (hash) {
    window.history.replaceState({}, '', path);
  }

  if (hash) {
    requestAnimationFrame(() => {
      const el = document.getElementById(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    });
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

export function applyRouteMeta({ title, description, canonical }) {
  if (typeof document === 'undefined') return;
  document.title = title;

  const setMeta = (selector, attr, val) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute(attr, val);
  };

  setMeta('meta[name="description"]', 'content', description);
  setMeta('meta[property="og:title"]', 'content', title);
  setMeta('meta[property="og:description"]', 'content', description);
  setMeta('meta[property="og:url"]', 'content', canonical);
  setMeta('meta[name="twitter:title"]', 'content', title);
  setMeta('meta[name="twitter:description"]', 'content', description);
  setMeta('link[rel="canonical"]', 'href', canonical);
}
