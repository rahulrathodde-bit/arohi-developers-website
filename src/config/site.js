/**
 * ─────────────────────────────────────────────────────────────
 *  AROHI DEVELOPERS – SITE SETTINGS
 *  Edit this one file to update company details across the site.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: 'Arohi Developers',
  tagline: 'Earth Movers',
  shortDescription:
    'Professional earthmoving, JCB, excavation and site development services in Pune, backed by 24 years of experience.',
  yearsOfExperience: 24,

  // Your live website address (used for SEO tags). Leave as-is until you have a domain.
  // On Vercel this is filled in automatically from the production URL at build time.
  url: import.meta.env.VITE_SITE_URL || '',

  // ── Founder ─────────────────────────────────────────────
  founder: {
    name: 'Sanju Naik',
    title: 'Founder',
    roles: 'Entrepreneur & Businessman',
    photo: '/images/founder.webp',
  },

  // ── Contact ─────────────────────────────────────────────
  phones: [
    { display: '+91 95037 40266', number: '919503740266' },
    { display: '+91 96897 58709', number: '919689758709' },
  ],
  // Both numbers are on WhatsApp. The first one is used for the floating button.
  whatsapp: [
    { display: '+91 95037 40266', number: '919503740266' },
    { display: '+91 96897 58709', number: '919689758709' },
  ],
  email: 'snnaik8522@gmail.com',

  address: {
    line1: 'Office No. 6, Sujit Complex, 2nd Floor',
    line2: 'Near Vadgaon Bridge, Sinhgad Road',
    city: 'Pune',
    state: 'Maharashtra',
    postalCode: '411041',
    country: 'IN',
  },

  // Used by the Google Map on the Contact page. Replace with your exact
  // Google Maps place name or "lat,lng" once your business is listed.
  mapQuery: 'Sujit Complex, Vadgaon Bridge, Sinhgad Road, Pune 411041',

  // TODO: add opening hours if you want them shown, e.g. 'Mon – Sat, 9:00 AM – 7:00 PM'
  hours: '',

  // ── Social media ────────────────────────────────────────
  // Paste full profile links. Icons only appear for the links you fill in.
  social: {
    facebook: '',
    instagram: '',
    youtube: '',
    linkedin: '',
  },

  // ── Contact form delivery ───────────────────────────────
  // Without a key, the form sends the enquiry through WhatsApp or email.
  // For direct email delivery, create a free access key at https://web3forms.com
  // (using snnaik8522@gmail.com) and paste it here or set VITE_WEB3FORMS_KEY in Vercel.
  web3formsKey: import.meta.env.VITE_WEB3FORMS_KEY || '',
}

export const fullAddress = `${site.address.line1}, ${site.address.line2}, ${site.address.city}, ${site.address.state} ${site.address.postalCode}`

export const telLink = (n = site.phones[0].number) => `tel:+${n}`

export const waLink = (
  text = 'Hello Arohi Developers, I would like to enquire about your earthmoving / JCB services.',
  n = site.whatsapp[0].number,
) => `https://wa.me/${n}?text=${encodeURIComponent(text)}`

export const mailLink = (subject = 'Enquiry from website', body = '') =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`

export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`
export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`
