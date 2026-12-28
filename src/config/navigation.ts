export const routes = {
  home: '/',
  about: '/about/',
  services: '/services/',
  contact: '/contact/',
  thankYou: '/thank-you/',
  privacy: '/privacy-policy/',
} as const;

export const serviceUrl = (id: string) => `${routes.services}${id}/`;

const home = { label: 'Home', href: routes.home };
const about = { label: 'About us', href: routes.about };
const services = { label: 'Services', href: routes.services };
// These three are sections of the home page
const products = { label: 'Products', href: `${routes.home}#products` };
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
