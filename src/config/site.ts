export const SITE_CONFIG = {
  brandName: 'Saltwind',
  fullName: 'Saltwind Resort & Kitchen',
  tagline: 'Coastal Resort & Wood-Fired Kitchen',
  demoNotice: 'Demo website — sample prices, facts, and reviews are illustrative only.',

  // Web3Forms access key — replace with your live key from web3forms.com
  web3formsEndpoint: 'https://api.web3forms.com/submit',
  web3formsAccessKey:
    (typeof import.meta !== 'undefined' && import.meta.env?.VITE_WEB3FORMS_KEY) ||
    '00000000-0000-0000-0000-000000000000',

  // Contact details
  phoneDisplay: '+91 832 555 0148',
  phoneHref: 'tel:+918325550148',
  whatsappNumber: '918325550148',
  whatsappHref:
    'https://wa.me/918325550148?text=Hello%20Saltwind%20Resort%20%26%20Kitchen%2C%20I%20would%20like%20to%20enquire%20about%20a%20stay%20or%20table.',
  email: 'stay@saltwindresort.example',
  emailHref: 'mailto:stay@saltwindresort.example',

  addressLines: [
    '14 Driftwood Cove Road, Palolem Headland',
    'Canacona, South Goa 403702, India',
  ],
  coordinates: '15.0100° N, 74.0232° E',

  hours: {
    reception: 'Front Desk · Daily, 7:00 AM – 11:00 PM',
    breakfast: 'Breakfast · 7:30 AM – 10:30 AM',
    lunch: 'Lunch · 12:30 PM – 3:30 PM',
    dinner: 'Dinner · 6:30 PM – 10:30 PM',
    bar: 'Sunset Bar · 4:30 PM – 11:00 PM',
  },

  socials: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'Pinterest', href: 'https://pinterest.com' },
    { label: 'Journal', href: '/about' },
  ],
} as const;
