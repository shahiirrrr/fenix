import { mapUrl, site } from '@/config/site';

export type Schema = Record<string, unknown>;

const businessId = `${site.url}/#business`;

export const businessSchema: Schema = {
  '@type': 'LocalBusiness',
  '@id': businessId,
  name: site.name,
  legalName: site.legalName,
  slogan: site.tagline,
  url: `${site.url}/`,
  image: `${site.url}/og-default.png`,
  logo: `${site.url}/apple-touch-icon.png`,
  email: site.email,
  telephone: site.phones.map((phone) => phone.href.replace('tel:', '')),
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  hasMap: mapUrl,
};

export const websiteSchema: Schema = {
  '@type': 'WebSite',
  '@id': `${site.url}/#website`,
  name: site.name,
  url: `${site.url}/`,
  publisher: { '@id': businessId },
};

export function serviceSchema(
  name: string,
  description: string,
  path: string,
): Schema {
  return {
    '@type': 'Service',
    name,
    description,
    url: new URL(path, site.url).href,
    provider: { '@id': businessId },
    areaServed: { '@type': 'Country', name: 'India' },
  };
}

export type Crumb = { label: string; href: string };

export function breadcrumbSchema(crumbs: Crumb[]): Schema {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.label,
      item: new URL(crumb.href, site.url).href,
    })),
  };
}
