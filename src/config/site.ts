const building = '4/461, 2nd Floor, Valamkottil Towers';
const area = 'Kakkanad';

/**
 * Off until launch: every page tells search engines not to list it.
 * Set to true when the site goes live.
 */
export const allowIndexing: boolean = false;

/** Single source of truth for company details. Never hard-code these elsewhere. */
export const site = {
  name: 'Fenix Health Technologies',
  legalName: 'Fenix Health Technologies Private Limited',
  tagline: 'Engineering Excellence for Better Patient Care',
  url: 'https://www.fenixhealthtech.com',
  locale: 'en_IN',
  email: 'info@fenixhealthtech.com',
  phones: [
    { display: '+91 90488 19757', href: 'tel:+919048819757' },
    { display: '+91 97468 08496', href: 'tel:+919746808496' },
  ],
  address: {
    building,
    area,
    street: `${building}, ${area}`,
    city: 'Kochi',
    region: 'Kerala',
    postalCode: '682021',
    country: 'IN',
  },
} as const;

export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;

/** Opens the office in Google Maps. */
export const mapUrl = `https://www.google.com/maps/search/?${new URLSearchParams(
  {
    api: '1',
    query: `Valamkottil Towers, ${site.address.area}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`,
  },
)}`;
