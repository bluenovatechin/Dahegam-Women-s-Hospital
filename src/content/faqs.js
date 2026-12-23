import { contact, pndtNotice } from '../../data.js';

/** Answers use only facts confirmed by the hospital. */
export const faqs = [
  {
    q: { en: 'Can I come at night in an emergency?', gu: 'ઇમરજન્સીમાં રાત્રે આવી શકાય?' },
    a: {
      en: `Yes. The hospital is open 24/7 for emergencies and deliveries. If you can, call ${contact.phone.display} on the way.`,
      gu: `હા. ઇમરજન્સી અને પ્રસુતિ માટે હોસ્પિટલ ૨૪ કલાક ખુલ્લી છે. શક્ય હોય તો રસ્તામાંથી ${contact.phone.display} પર ફોન કરો.`,
    },
  },
  {
    q: { en: 'How do I book an appointment?', gu: 'એપોઇન્ટમેન્ટ કેવી રીતે લેવી?' },
    a: {
      en: 'Call reception or send the form on this page through WhatsApp. Reception will confirm the doctor’s timing.',
      gu: 'રિસેપ્શન પર ફોન કરો અથવા આ પેજનું ફોર્મ WhatsApp દ્વારા મોકલો. ડૉક્ટરનો સમય રિસેપ્શન પરથી જણાવવામાં આવશે.',
    },
  },
  {
    q: { en: 'Is painless delivery available?', gu: 'દર્દ રહિત સુવાવડની સુવિધા છે?' },
    a: {
      en: 'Yes. Discuss it with your gynecologist during your pregnancy check-ups so it can be planned for you.',
      gu: 'હા. ગર્ભાવસ્થાની તપાસ દરમિયાન આપના ડૉક્ટર સાથે વાત કરો, જેથી અગાઉથી આયોજન થઈ શકે.',
    },
  },
  {
    q: { en: 'What rooms are available?', gu: 'કયા પ્રકારના રૂમ ઉપલબ્ધ છે?' },
    a: {
      en: 'Deluxe Rooms (A.C.) and Special Rooms. Call reception for availability and charges.',
      gu: 'ડીલક્ષ રૂમ (એ.સી.) અને સ્પેશ્યલ રૂમ. ઉપલબ્ધતા અને ચાર્જ માટે રિસેપ્શન પર ફોન કરો.',
    },
  },
  {
    q: { en: 'Where can I buy medicines?', gu: 'દવા ક્યાંથી મળશે?' },
    a: contact.pharmacy,
  },
  {
    q: { en: 'Can you tell the sex of the baby?', gu: 'બાળકની જાતિ જાણી શકાય?' },
    a: pndtNotice.lines[0],
  },
];
