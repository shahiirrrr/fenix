export const routes = {
  home: '/',
  about: '/about/',
  services: '/services/',
  products: '/products/',
  autoclave: '/products/hphv-autoclave/',
  contact: '/contact/',
  thankYou: '/thank-you/',
  privacy: '/privacy-policy/',
  sitemap: '/sitemap/',
} as const;

export const serviceUrl = (id: string) => `${routes.services}${id}/`;

/** Sections of the products page. */
export const productRanges = {
  gas: { id: 'medical-gas', label: 'Medical gas' },
  sterilisation: { id: 'sterilisation', label: 'Sterilisation' },
  steel: { id: 'steel-furniture', label: 'Steel furniture' },
} as const;

export const productUrl = (range: keyof typeof productRanges) =>
  `${routes.products}#${productRanges[range].id}`;

const home = { label: 'Home', href: routes.home };
const about = { label: 'About us', href: routes.about };
const services = { label: 'Services', href: routes.services };
const products = { label: 'Products', href: routes.products };
// These two are sections of the home page
const quality = { label: 'Quality', href: `${routes.home}#quality` };
const support = { label: 'Support', href: `${routes.home}#support` };

export const mainNav = [
  home,
  about,
  services,
  products,
  { label: 'Contact', href: routes.contact },
];

export const footerNav = [home, about, services, products, quality, support];
