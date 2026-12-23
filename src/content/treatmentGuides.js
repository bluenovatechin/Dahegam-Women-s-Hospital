/**
 * General patient information for selected services. `serviceId` matches services[].id in data.js.
 * Medical wording must be reviewed by the hospital's doctors before publishing changes.
 */
export const treatmentGuides = [
  {
    serviceId: 'maternity-painless-delivery',
    slug: 'painless-delivery',
    title: { en: 'Maternity & Painless Delivery', gu: 'પ્રસુતિ અને દર્દ રહિત સુવાવડ' },
    intro: {
      en: 'Normal delivery with pain relief during labour, for mothers who want a more comfortable birth.',
      gu: 'પ્રસુતિ દરમિયાન દુખાવામાં રાહત સાથે નોર્મલ ડિલિવરી, જેથી માતાને વધુ આરામ રહે.',
    },
    photos: ['labour-room', 'baby-warmer'],
    blocks: [
      {
        title: { en: 'What painless delivery means', gu: 'દર્દ રહિત સુવાવડ એટલે શું?' },
        text: {
          en: 'Pain relief is given during labour, most often as an epidural: medicine given through a fine tube in the lower back. It greatly reduces labour pain while you stay awake. You may still feel pressure and take part in the birth.',
          gu: 'પ્રસુતિ દરમિયાન દુખાવો ઓછો કરવાની દવા આપવામાં આવે છે, મોટે ભાગે એપિડ્યુરલ દ્વારા, એટલે કે કમરના નીચેના ભાગમાં પાતળી નળી વડે. તેનાથી દુખાવો ઘણો ઘટે છે અને માતા જાગૃત રહે છે. દબાણ અનુભવાઈ શકે છે અને માતા પ્રસુતિમાં ભાગ લઈ શકે છે.',
        },
      },
      {
        title: { en: 'Tell your doctor beforehand if you have', gu: 'આ બાબતો ડૉક્ટરને અગાઉથી જણાવો' },
        items: [
          { en: 'A bleeding or clotting problem, or take blood-thinning medicine', gu: 'લોહી વહેવાની કે જામવાની તકલીફ, અથવા લોહી પાતળું કરવાની દવા ચાલુ હોય' },
          { en: 'Had back surgery or a spine problem', gu: 'કમરનું ઓપરેશન કે કરોડરજ્જુની તકલીફ હોય' },
          { en: 'An allergy to any medicine', gu: 'કોઈ દવાની એલર્જી હોય' },
          { en: 'High blood pressure, diabetes or a heart condition', gu: 'હાઈ બ્લડ પ્રેશર, ડાયાબિટીસ કે હૃદયની બીમારી હોય' },
        ],
      },
      {
        title: { en: 'Come to the hospital straight away for', gu: 'આવું થાય તો તરત હોસ્પિટલ આવો' },
        items: [
          { en: 'Regular pains that are getting stronger and closer together', gu: 'નિયમિત દુખાવો, જે વધતો જાય અને વારંવાર થાય' },
          { en: 'Leaking water or any bleeding', gu: 'પાણી પડવું અથવા લોહી પડવું' },
          { en: 'Your baby moving less than usual', gu: 'બાળકનું હલનચલન રોજ કરતાં ઓછું લાગે' },
          { en: 'Severe headache, blurred vision or fits', gu: 'સખત માથાનો દુખાવો, ઝાંખું દેખાવું કે ખેંચ આવવી' },
        ],
      },
    ],
  },
  {
    serviceId: 'video-laparoscopy-hysteroscopy',
    slug: 'laparoscopy-hysteroscopy',
    title: { en: 'Laparoscopy & Hysteroscopy', gu: 'લેપ્રોસ્કોપી અને હિસ્ટ્રોસ્કોપી' },
    intro: {
      en: 'Camera-guided procedures that let the doctor see and treat problems of the uterus, tubes and ovaries.',
      gu: 'કેમેરાની મદદથી ગર્ભાશય, નળી અને અંડાશયની તકલીફ જોવાની અને સારવાર કરવાની પદ્ધતિ.',
    },
    photos: ['operation-theatre'],
    blocks: [
      {
        title: { en: 'How the two differ', gu: 'બંને વચ્ચેનો તફાવત' },
        compare: [
          {
            title: { en: 'Laparoscopy', gu: 'લેપ્રોસ્કોપી' },
            text: {
              en: 'A thin camera is passed through small cuts on the abdomen. It shows the outside of the uterus, the tubes and the ovaries.',
              gu: 'પેટ પર નાના કાપા દ્વારા પાતળો કેમેરા દાખલ કરવામાં આવે છે. તેનાથી ગર્ભાશયનો બહારનો ભાગ, નળીઓ અને અંડાશય દેખાય છે.',
            },
          },
          {
            title: { en: 'Hysteroscopy', gu: 'હિસ્ટ્રોસ્કોપી' },
            text: {
              en: 'A thin camera is passed through the vagina into the uterus. There are no cuts on the abdomen. It shows the inside of the uterus.',
              gu: 'યોનિમાર્ગ દ્વારા પાતળો કેમેરા ગર્ભાશયમાં દાખલ કરવામાં આવે છે. પેટ પર કાપો પડતો નથી. તેનાથી ગર્ભાશયની અંદરનો ભાગ દેખાય છે.',
            },
          },
        ],
      },
      {
        title: { en: 'Your doctor may suggest it for', gu: 'ડૉક્ટર આ તકલીફોમાં સલાહ આપી શકે' },
        items: [
          { en: 'Ovarian cysts or fibroids', gu: 'અંડાશયની ગાંઠ (સિસ્ટ) કે ગર્ભાશયની ગાંઠ (ફાઇબ્રોઇડ)' },
          { en: 'Heavy or irregular bleeding', gu: 'વધુ પડતું કે અનિયમિત માસિક' },
          { en: 'Difficulty getting pregnant, including blocked tubes', gu: 'ગર્ભ રહેવામાં તકલીફ, જેમાં બંધ નળીનો સમાવેશ થાય છે' },
          { en: 'Long-lasting pelvic pain or suspected endometriosis', gu: 'પેડુમાં લાંબા સમયનો દુખાવો કે એન્ડોમેટ્રિઓસિસની શંકા' },
        ],
      },
      {
        title: { en: 'Before the procedure', gu: 'પ્રોસિજર પહેલાં' },
        items: [
          { en: 'Bring all earlier reports and a list of your medicines', gu: 'અગાઉના તમામ રિપોર્ટ અને ચાલુ દવાઓની યાદી સાથે લાવો' },
          { en: 'Ask how long to stop eating and drinking beforehand', gu: 'કેટલા કલાક પહેલાંથી ખાવા-પીવાનું બંધ કરવું તે પૂછી લો' },
          { en: 'Tell the doctor if you might be pregnant', gu: 'ગર્ભ રહ્યો હોવાની શક્યતા હોય તો ડૉક્ટરને જણાવો' },
          { en: 'Arrange for someone to take you home', gu: 'ઘરે લઈ જવા માટે કોઈ સાથે હોય તેવી વ્યવસ્થા કરો' },
        ],
      },
      {
        title: { en: 'After you go home', gu: 'ઘરે ગયા પછી' },
        text: {
          en: 'Your doctor will tell you when to resume work, exercise and lifting. Call the hospital straight away for fever, heavy bleeding, worsening pain or discharge from a wound.',
          gu: 'કામ, કસરત અને વજન ઊંચકવાનું ક્યારે શરૂ કરવું તે ડૉક્ટર જણાવશે. તાવ, વધુ લોહી પડવું, વધતો દુખાવો કે ઘામાંથી પ્રવાહી નીકળે તો તરત હોસ્પિટલને ફોન કરો.',
        },
      },
    ],
  },
  {
    serviceId: 'infertility-treatment-center',
    slug: 'infertility-treatment',
    title: { en: 'Infertility Treatment', gu: 'વંધ્યત્વ નિવારણ' },
    intro: {
      en: 'Finding out why pregnancy is not happening, and planning treatment with both partners.',
      gu: 'ગર્ભ ન રહેવાનું કારણ શોધવું અને પતિ-પત્ની બંને સાથે મળીને સારવારનું આયોજન કરવું.',
    },
    photos: ['consulting-room'],
    blocks: [
      {
        title: { en: 'When to see a doctor', gu: 'ડૉક્ટરને ક્યારે મળવું?' },
        items: [
          { en: 'Under 35: after one year of trying', gu: '૩૫ વર્ષથી ઓછી ઉંમર: એક વર્ષ પ્રયત્ન કર્યા પછી' },
          { en: '35 or older: after six months of trying', gu: '૩૫ વર્ષ કે વધુ ઉંમર: છ મહિના પ્રયત્ન કર્યા પછી' },
          { en: 'Sooner if periods are irregular or absent, or if you have had pelvic surgery or infection', gu: 'માસિક અનિયમિત હોય કે ન આવતું હોય, અથવા પેડુનું ઓપરેશન કે ઇન્ફેક્શન થયું હોય તો વહેલા મળો' },
        ],
      },
      {
        title: { en: 'Come together if you can', gu: 'શક્ય હોય તો બંને સાથે આવો' },
        text: {
          en: 'The cause can be in either partner, in both, or not found at all. Seeing both of you early avoids repeating tests and losing time.',
          gu: 'કારણ પતિ, પત્ની કે બંનેમાં હોઈ શકે છે, અને ક્યારેક કારણ મળતું નથી. શરૂઆતથી બંનેની તપાસ થાય તો સમય બચે છે અને તપાસ ફરી કરવી પડતી નથી.',
        },
      },
      {
        title: { en: 'Tests your doctor may advise', gu: 'ડૉક્ટર આ તપાસની સલાહ આપી શકે' },
        items: [
          { en: 'Blood tests, including hormones', gu: 'હોર્મોન સહિત લોહીની તપાસ' },
          { en: 'Sonography of the uterus and ovaries', gu: 'ગર્ભાશય અને અંડાશયની સોનોગ્રાફી' },
          { en: 'Semen analysis', gu: 'વીર્યની તપાસ' },
          { en: 'A test to see whether the tubes are open', gu: 'નળી ખુલ્લી છે કે નહીં તેની તપાસ' },
        ],
      },
      {
        title: { en: 'Bring to the first visit', gu: 'પહેલી મુલાકાતમાં સાથે લાવો' },
        items: [
          { en: 'Dates of your last few periods', gu: 'છેલ્લા થોડા માસિકની તારીખો' },
          { en: 'Earlier test reports and treatment papers of both partners', gu: 'બંનેના અગાઉના રિપોર્ટ અને સારવારના કાગળો' },
          { en: 'Names of medicines either of you takes', gu: 'બંનેની ચાલુ દવાઓના નામ' },
        ],
      },
    ],
  },
  {
    serviceId: 'sonography-department',
    slug: 'sonography',
    title: { en: 'Sonography', gu: 'સોનોગ્રાફી' },
    intro: {
      en: 'Ultrasound scans for pregnancy and for checking the uterus and ovaries.',
      gu: 'ગર્ભાવસ્થા તેમજ ગર્ભાશય અને અંડાશયની તપાસ માટે સોનોગ્રાફી.',
    },
    photos: ['sonography'],
    showPndtNotice: true,
    blocks: [
      {
        title: { en: 'Common pregnancy scans', gu: 'ગર્ભાવસ્થાની સામાન્ય સોનોગ્રાફી' },
        items: [
          { en: 'Early weeks: confirms the pregnancy and helps set the due date', gu: 'શરૂઆતના અઠવાડિયા: ગર્ભની ખાતરી અને ડિલિવરીની અંદાજિત તારીખ માટે' },
          { en: '11 to 13 weeks: first-trimester screening scan', gu: '૧૧ થી ૧૩ અઠવાડિયા: પ્રથમ ત્રિમાસની સ્ક્રીનિંગ સોનોગ્રાફી' },
          { en: '18 to 20 weeks: detailed check of the baby’s organs', gu: '૧૮ થી ૨૦ અઠવાડિયા: બાળકના અંગોની વિગતવાર તપાસ' },
          { en: 'Later weeks: growth, position and fluid, if your doctor advises it', gu: 'પછીના અઠવાડિયા: ડૉક્ટરની સલાહ મુજબ બાળકનો વિકાસ, સ્થિતિ અને પાણીની તપાસ' },
        ],
      },
      {
        title: { en: 'How to prepare', gu: 'તૈયારી કેવી રીતે કરવી?' },
        items: [
          { en: 'Ask when booking whether you need a full bladder. Some scans do.', gu: 'એપોઇન્ટમેન્ટ લેતી વખતે પૂછી લો કે પેશાબ ભરેલો રાખવાનો છે કે નહીં. અમુક સોનોગ્રાફીમાં તે જરૂરી છે.' },
          { en: 'Bring the doctor’s note, a photo ID and earlier scan reports', gu: 'ડૉક્ટરની ચિઠ્ઠી, ફોટો ઓળખપત્ર અને અગાઉના સોનોગ્રાફી રિપોર્ટ સાથે લાવો' },
          { en: 'Wear loose, two-piece clothing', gu: 'ઢીલા અને બે ભાગના કપડાં પહેરો' },
        ],
      },
    ],
  },
];

export const getGuideByService = (serviceId) =>
  treatmentGuides.find((g) => g.serviceId === serviceId);

/** Treatment page when one exists, otherwise the full services list. */
export const servicePath = (serviceId) => {
  const guide = getGuideByService(serviceId);
  return guide ? `/services/${guide.slug}` : '/services';
};
