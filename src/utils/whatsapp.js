import { contact } from '../../data.js';

export function whatsappUrl(text) {
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const greeting = {
  en: 'Hello, I would like to ask about an appointment.',
  gu: 'નમસ્તે, મારે એપોઇન્ટમેન્ટ વિશે પૂછવું છે.',
};
