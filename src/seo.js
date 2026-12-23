import { contact, doctors, hospital } from '../data.js';
import { treatmentGuides } from './content/treatmentGuides.js';

const SUFFIX = { en: hospital.name.en, gu: hospital.name.gu };
const page = (path, title, description) => ({
  path,
  title: { en: `${title.en} | ${SUFFIX.en}`, gu: `${title.gu} | ${SUFFIX.gu}` },
  description,
});

/** One entry per public page. Drives browser titles, the prerendered HTML heads and sitemap.xml. */
export const pages = [
  page(
    '/',
    { en: 'Maternity & Gynecology in Dahegam', gu: 'દહેગામમાં પ્રસુતિ અને સ્ત્રીરોગ હોસ્પિટલ' },
    {
      en: `Maternity, painless delivery, gynecology, laparoscopy, infertility care and sonography in Dahegam, Gandhinagar. Open 24/7 for emergencies. Call ${contact.phone.display}.`,
      gu: `દહેગામ, ગાંધીનગરમાં પ્રસુતિ, દર્દ રહિત સુવાવડ, સ્ત્રીરોગ, લેપ્રોસ્કોપી, વંધ્યત્વ નિવારણ અને સોનોગ્રાફી. ફોન ${contact.phone.display}.`,
    }
  ),
  page(
    '/about',
    { en: 'About & Hospital Photos', gu: 'પરિચય અને હોસ્પિટલના ફોટા' },
    {
      en: 'See the reception, consulting rooms, labour room, operation theatre and patient rooms at Dahegam Women’s Hospital.',
      gu: 'દહેગામ વુમન્સ હોસ્પિટલના રિસેપ્શન, કન્સલ્ટીંગ રૂમ, લેબર રૂમ, ઓપરેશન થિયેટર અને દર્દી રૂમના ફોટા જુઓ.',
    }
  ),
  page(
    '/doctors',
    { en: 'Our Doctors', gu: 'અમારા ડૉક્ટર્સ' },
    {
      en: `Meet ${doctors.map((d) => d.name.en).join(', ')} at Dahegam Women’s Hospital, Gandhinagar.`,
      gu: `દહેગામ વુમન્સ હોસ્પિટલના ${doctors.map((d) => d.name.gu).join(', ')} નો પરિચય.`,
    }
  ),
  ...doctors.map((d) =>
    page(`/doctors/${d.id}`, { en: `${d.name.en}, ${d.specialty.en}`, gu: `${d.name.gu}, ${d.specialty.gu}` }, d.bio)
  ),
  page(
    '/services',
    { en: 'Facilities & Treatments', gu: 'ઉપલબ્ધ સુવિધાઓ' },
    {
      en: 'All 12 maternity, gynecology, surgery, fertility, sonography and room facilities at Dahegam Women’s Hospital.',
      gu: 'દહેગામ વુમન્સ હોસ્પિટલમાં ઉપલબ્ધ પ્રસુતિ, સ્ત્રીરોગ, ઓપરેશન, વંધ્યત્વ, સોનોગ્રાફી અને રૂમની તમામ ૧૨ સુવિધાઓ.',
    }
  ),
  ...treatmentGuides.map((g) =>
    page(`/services/${g.slug}`, { en: `${g.title.en} in Dahegam`, gu: g.title.gu }, g.intro)
  ),
  page(
    '/patient-care',
    { en: 'Pregnancy Diet Chart', gu: 'ગર્ભાવસ્થા આહાર ચાર્ટ' },
    {
      en: 'Daily pregnancy diet chart in English and Gujarati, from early morning to bedtime, with quantities. Free to print.',
      gu: 'સવારથી રાત સુધીનો ગર્ભાવસ્થાનો દૈનિક આહાર ચાર્ટ, માત્રા સાથે. પ્રિન્ટ પણ કરી શકાય.',
    }
  ),
  page(
    '/contact',
    { en: 'Contact, Map & Directions', gu: 'સંપર્ક, નકશો અને સરનામું' },
    {
      en: `301, 302 Balmukund Square, near Nehru Chowkdi, Dahegam 382305. Call or WhatsApp ${contact.phone.display}.`,
      gu: `${contact.address.gu.full}. ફોન ${contact.phone.display}.`,
    }
  ),
  page(
    '/privacy',
    { en: 'Privacy Policy', gu: 'પ્રાઇવસી પોલિસી' },
    { en: 'How Dahegam Women’s Hospital handles details shared through this website.', gu: 'આ વેબસાઇટ દ્વારા આપેલી વિગતોનો ઉપયોગ કેવી રીતે થાય છે.' }
  ),
  page(
    '/terms',
    { en: 'Terms of Use', gu: 'ઉપયોગની શરતો' },
    { en: 'Terms for using the Dahegam Women’s Hospital website and its health information.', gu: 'દહેગામ વુમન્સ હોસ્પિટલની વેબસાઇટના ઉપયોગની શરતો.' }
  ),
];

export const notFoundPage = page(
  null,
  { en: 'Page Not Found', gu: 'પેજ મળ્યું નથી' },
  { en: 'This page does not exist.', gu: 'આ પેજ ઉપલબ્ધ નથી.' }
);

const normalise = (path) => path.replace(/\/+$/, '') || '/';
export const findPage = (path) => pages.find((p) => p.path === normalise(path));

/** Folder-style URL, matching how the static host serves prerendered pages. */
export const pageUrl = (siteUrl, path) =>
  path === '/' ? siteUrl : `${siteUrl}${path.slice(1)}/`;

export const hospitalSchema = (siteUrl) => ({
  '@context': 'https://schema.org',
  '@type': 'Hospital',
  name: hospital.name.en,
  alternateName: hospital.name.gu,
  url: siteUrl,
  telephone: contact.phone.e164,
  logo: `${siteUrl}images/logo-stacked.png`,
  image: `${siteUrl}images/og-image.jpg`,
  medicalSpecialty: ['Gynecologic', 'Obstetric'],
  address: {
    '@type': 'PostalAddress',
    streetAddress: '301, 302, Balmukund Square, Opp. Amin Society, Near Nehru Chowkdi',
    addressLocality: 'Dahegam',
    addressRegion: 'Gujarat',
    postalCode: '382305',
    addressCountry: 'IN',
  },
});
