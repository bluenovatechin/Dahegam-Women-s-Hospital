import { contact, hospital } from '../../data.js';

const phone = contact.phone.display;

export const privacyPolicy = {
  title: { en: 'Privacy Policy', gu: 'પ્રાઇવસી પોલિસી' },
  subtitle: {
    en: 'What happens to the information you share on this website.',
    gu: 'આ વેબસાઇટ પર આપ જે માહિતી આપો છો તેનું શું થાય છે.',
  },
  sections: [
    {
      title: { en: 'Inquiry form', gu: 'પૂછપરછ ફોર્મ' },
      text: {
        en: 'The form asks for your name, mobile number, age and address. When you submit it, WhatsApp opens with these details in a message to the hospital. Nothing is sent until you press send in WhatsApp, and this website does not store your details.',
        gu: 'ફોર્મમાં નામ, મોબાઈલ નંબર, ઉંમર અને સરનામું પૂછવામાં આવે છે. ફોર્મ મોકલતાં આ વિગતો સાથે હોસ્પિટલ માટેનો મેસેજ WhatsApp માં ખુલે છે. આપ WhatsApp માં મોકલો નહીં ત્યાં સુધી કંઈ મોકલાતું નથી, અને આ વેબસાઇટ આપની વિગતો સાચવતી નથી.',
      },
    },
    {
      title: { en: 'How the hospital uses it', gu: 'હોસ્પિટલ તેનો ઉપયોગ કેવી રીતે કરે છે' },
      text: {
        en: 'Your details are used to reply to your inquiry and arrange your visit. Please do not send reports or sensitive medical details through the form. Discuss them with the doctor.',
        gu: 'આપની વિગતોનો ઉપયોગ પૂછપરછનો જવાબ આપવા અને મુલાકાત ગોઠવવા માટે થાય છે. રિપોર્ટ કે અંગત તબીબી વિગતો ફોર્મ દ્વારા ન મોકલો. તે અંગે ડૉક્ટર સાથે વાત કરો.',
      },
    },
    {
      title: { en: 'Stored on your device', gu: 'આપના ડિવાઇસ પર શું સચવાય છે' },
      text: {
        en: 'The website remembers only your language choice, English or Gujarati, in your browser.',
        gu: 'વેબસાઇટ આપના બ્રાઉઝરમાં ફક્ત ભાષાની પસંદગી (અંગ્રેજી કે ગુજરાતી) યાદ રાખે છે.',
      },
    },
    {
      title: { en: 'Other services', gu: 'અન્ય સેવાઓ' },
      text: {
        en: 'The website uses Google Fonts and shows a Google map on the Contact page. Google may receive your IP address and set cookies when these load. WhatsApp messages are covered by WhatsApp’s own privacy policy.',
        gu: 'વેબસાઇટ Google Fonts વાપરે છે અને સંપર્ક પેજ પર Google નો નકશો બતાવે છે. તે લોડ થાય ત્યારે Google ને આપનું IP એડ્રેસ મળી શકે અને તે કૂકીઝ મૂકી શકે. WhatsApp મેસેજ પર WhatsApp ની પોતાની પ્રાઇવસી પોલિસી લાગુ પડે છે.',
      },
    },
    {
      title: { en: 'Questions or removal', gu: 'પ્રશ્ન અથવા વિગત દૂર કરવા' },
      text: {
        en: `To ask about your details, or to have an inquiry removed, call ${phone}.`,
        gu: `આપની વિગતો વિશે પૂછવા અથવા પૂછપરછ દૂર કરાવવા ${phone} પર ફોન કરો.`,
      },
    },
  ],
};

export const terms = {
  title: { en: 'Terms of Use', gu: 'ઉપયોગની શરતો' },
  subtitle: {
    en: `Please read this before relying on information from the ${hospital.name.en} website.`,
    gu: `${hospital.name.gu} ની વેબસાઇટની માહિતી પર આધાર રાખતાં પહેલાં આ વાંચો.`,
  },
  sections: [
    {
      title: { en: 'Not medical advice', gu: 'આ તબીબી સલાહ નથી' },
      text: {
        en: 'Treatment pages and the diet chart give general information. They do not replace an examination or your doctor’s advice.',
        gu: 'સારવારના પેજ અને આહાર ચાર્ટ સામાન્ય માહિતી આપે છે. તે તપાસ કે ડૉક્ટરની સલાહનો વિકલ્પ નથી.',
      },
    },
    {
      title: { en: 'Emergencies', gu: 'ઇમરજન્સી' },
      text: {
        en: `Do not use the form in an emergency. Call ${phone} or come to the hospital, which is open 24/7 for emergencies and deliveries.`,
        gu: `ઇમરજન્સીમાં ફોર્મનો ઉપયોગ ન કરો. ${phone} પર ફોન કરો અથવા હોસ્પિટલ આવો. ઇમરજન્સી અને પ્રસુતિ માટે હોસ્પિટલ ૨૪ કલાક ખુલ્લી છે.`,
      },
    },
    {
      title: { en: 'Appointments', gu: 'એપોઇન્ટમેન્ટ' },
      text: {
        en: 'Sending an inquiry does not confirm an appointment. It is confirmed only when reception replies to you.',
        gu: 'પૂછપરછ મોકલવાથી એપોઇન્ટમેન્ટ નક્કી થતી નથી. રિસેપ્શન તરફથી જવાબ મળે ત્યારે જ તે નક્કી ગણાય.',
      },
    },
    {
      title: { en: 'Changes and links', gu: 'ફેરફાર અને લિંક' },
      text: {
        en: 'Facilities, timings and doctors may change, so please confirm by phone before you visit. Links to Google Maps and WhatsApp open services the hospital does not control.',
        gu: 'સુવિધાઓ, સમય અને ડૉક્ટર્સમાં ફેરફાર થઈ શકે છે, તેથી આવતાં પહેલાં ફોન પર ખાતરી કરો. Google Maps અને WhatsApp ની લિંક એવી સેવાઓ ખોલે છે જેના પર હોસ્પિટલનું નિયંત્રણ નથી.',
      },
    },
  ],
};
