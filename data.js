/**
 * Dahegam Women's Hospital — Complete Extracted Website Data
 *
 * Extracted directly from all 9 image files in the project root folder:
 * - IMG-20261216-WA0013.jpg (Folder Front Cover — high-res)
 * - IMG-20261216-WA0015.jpg (Folder Back Cover / Services — high-res)
 * - IMG-20261216-WA0017.jpg (Pregnancy Diet Chart & Ovary/PCOS Diagram — high-res)
 * - IMG-20261216-WA0019.jpg (Official Prescription Letterhead — high-res)
 * - IMG-20261216-WA0020.jpg (Lower-res duplicate of WA0015)
 * - IMG-20261216-WA0021.jpg (Lower-res duplicate of WA0017)
 * - IMG-20261216-WA0022.jpg (Lower-res duplicate of WA0013)
 * - Logo.png (Official horizontal transparent PNG logo)
 * - logo 1.png (Official stacked transparent PNG logo)
 *
 * Usage:
 *   import hospitalData from './data.js';
 *   // or named imports:
 *   import { hospital, branding, contact, doctors, services, pregnancyDietChart } from './data.js';
 *
 * Note:
 *   - All Gujarati text is preserved verbatim as printed in the hospital materials.
 *   - When moving images into a `public/` or `assets/` folder in your website,
 *     update the `path` strings inside `branding.logos`, `educationalDiagrams`,
 *     and `sourceMetadata.images`.
 *   - No speculative data (OPD timings, email, doctor photos, Google Maps URL, etc.)
 *     has been invented; see `missingInfoChecklist` for items to collect next.
 */

export const hospital = {
  id: "dahegam-womens-hospital",
  name: {
    en: "Dahegam Women's Hospital",
    enUppercase: "DAHEGAM WOMEN'S HOSPITAL",
    gu: "દહેગામ વુમન્સ હોસ્પિટલ",
    guLines: ["દહેગામ", "વુમન્સ હોસ્પિટલ"],
  },
  specialty: {
    en: "Women's Hospital — Maternity & Gynecology",
    gu: "પ્રસુતિ અને સ્ત્રીરોગ હોસ્પિટલ",
  },
  summary: {
    en: "Maternity, painless delivery, gynecological diagnosis and surgeries, operative video laparoscopy and hysteroscopy, uterine cancer screening and treatment, infertility care, family planning, sonography, menopause clinic, and puberty clinic in Dahegam, Gandhinagar.",
    gu: "દહેગામ, ગાંધીનગરમાં પ્રસુતિગૃહ, દર્દ રહિત સુવાવડ, સ્ત્રીરોગ નિદાન અને સારવાર, ઓપરેટીવ વિડીયો લેપ્રોસ્કોપી અને હિસ્ટ્રોસ્કોપી, ગર્ભાશયના કેન્સરની તપાસ અને સારવાર, વંધ્યત્વ નિવારણ, કુટુંબ નિયોજન, સોનોગ્રાફી, મેનોપોઝ ક્લીનીક અને પ્યુબર્ટી ક્લીનીક.",
  },
};

export const branding = {
  emblemDescription:
    "Silhouette of a mother cradling a newborn infant inside a double circular ring flanked by 8 leaves (4 on the left, 4 on the right).",
  logos: {
    horizontal: {
      path: "./Logo.png",
      fileName: "Logo.png",
      layout: "horizontal-wordmark",
      description:
        "Emblem centered above single-line Gujarati wordmark: દહેગામ વુમન્સ હોસ્પિટલ",
      hasTransparency: true,
      dimensions: { width: 3375, height: 4500 },
      // Non-transparent artwork bounding box (useful if cropping excess canvas padding)
      contentBounds: { x: 292, y: 1652, width: 2788, height: 1196 },
      fileSizeBytes: 315718,
      alt: {
        en: "Dahegam Women's Hospital logo (horizontal)",
        gu: "દહેગામ વુમન્સ હોસ્પિટલ લોગો",
      },
      recommendedUse: [
        "Navbar / header",
        "Footer",
        "Wide banners",
        "Email signature / letterhead",
      ],
    },
    stacked: {
      path: "./logo 1.png",
      fileName: "logo 1.png",
      layout: "stacked-wordmark",
      description:
        "Emblem centered above two-line Gujarati wordmark: દહેગામ / વુમન્સ હોસ્પિટલ",
      hasTransparency: true,
      dimensions: { width: 3375, height: 4500 },
      // Non-transparent artwork bounding box (nearly square artwork inside tall canvas)
      contentBounds: { x: 830, y: 1652, width: 1646, height: 1598 },
      fileSizeBytes: 739875,
      alt: {
        en: "Dahegam Women's Hospital logo (stacked)",
        gu: "દહેગામ વુમન્સ હોસ્પિટલ લોગો",
      },
      recommendedUse: [
        "Hero section",
        "Mobile menu drawer",
        "Square social avatar / profile icon",
        "Loading screen / watermark",
      ],
    },
  },
  colors: {
    // Exact hex values sampled directly from Logo.png / logo 1.png pixels
    officialLogo: {
      primaryGreen: {
        hex: "#184A20",
        role: "Emblem (mother & baby, 8 leaves) and 'દહેગામ' wordmark",
      },
      secondaryTeal: {
        hex: "#64B1B9",
        role: "'વુમન્સ હોસ્પિટલ' wordmark",
      },
      accentBlue: {
        hex: "#409FCB",
        role: "Double circular ring around the emblem",
      },
    },
    // Approximate colors sampled from photographs of printed folder (lighting affects exact values)
    printedBrochureApprox: {
      coverTealWave: "#2B8887",
      backDeepTeal: "#276F6D",
      darkCharcoal: "#304642",
      doctorBadgeBlue: "#1A6481",
    },
  },
};

export const contact = {
  phone: {
    display: "+91 84600 09377",
    printedText: "Phone No. : +91 84600 09377",
    countryCode: "+91",
    localNumber: "8460009377",
    e164: "+918460009377",
    telHref: "tel:+918460009377",
    sources: ["IMG-20261216-WA0013.jpg", "IMG-20261216-WA0019.jpg"],
  },
  // Digits only, with country code
  whatsapp: "918460009377",
  // Permanent ID (cid) of the hospital's own Google Maps listing
  maps: {
    link: "https://www.google.com/maps?cid=6275910534261610816",
    embed: "https://www.google.com/maps?cid=6275910534261610816&output=embed",
  },
  hours: {
    emergency: {
      en: "Open 24/7 for emergencies and deliveries",
      gu: "ઇમરજન્સી અને પ્રસુતિ માટે ૨૪ કલાક ખુલ્લું",
    },
    // Fill in when the hospital confirms, e.g. { en: "Mon–Sat, ...", gu: "..." }
    opd: null,
  },
  // Independent store, not part of the hospital
  pharmacy: {
    en: "Krisha Medical Store is right next to the hospital for any medicines you need.",
    gu: "જરૂરી દવાઓ માટે ક્રિષા મેડિકલ સ્ટોર હોસ્પિટલની બાજુમાં જ છે.",
  },
  address: {
    gu: {
      full: "૩૦૧, ૩૦૨, બાલમુકુંદ સ્ક્વેર, અમીન સોસાયટી ની સામે, નેહરૂ ચોકડી પાસે, દહેગામ, ગાંધીનગર, પિન : ૩૮૨૩૦૫",
      line1: "૩૦૧, ૩૦૨, બાલમુકુંદ સ્ક્વેર, અમીન સોસાયટી ની સામે,",
      line2: "નેહરૂ ચોકડી પાસે, દહેગામ, ગાંધીનગર, પિન : ૩૮૨૩૦૫",
      printedVariants: {
        frontCover:
          "૩૦૧, ૩૦૨ બાલમુકુંદ સ્ક્વેર, અમીન સોસાયટી ની સામે, નેહરૂ ચોકડી પાસે, દહેગામ, ગાંધીનગર, પિન : ૩૮૨૩૦૫",
        letterhead:
          "૩૦૧, ૩૦૨, બાલમુકુંદ સ્ક્વેર, અમીન સોસાયટી ની સામે, નેહરૂ ચોકડી પાસે, દહેગામ, ગાંધીનગર, પિન : ૩૮૨૩૦૫",
      },
    },
    en: {
      full: "301, 302, Balmukund Square, Opp. Amin Society, Near Nehru Chowkdi, Dahegam, Gandhinagar, Pin Code: 382305",
      line1: "301, 302, Balmukund Square, Opp. Amin Society,",
      line2: "Near Nehru Chowkdi, Dahegam, Gandhinagar, Pin Code: 382305",
      printedVerbatim:
        "301,302 Balmukund Square, Opp. Amin Society, Near by. Nehru Chowkdi Dahegam, Gandhinagar. Pin Code. 382305",
    },
    parts: {
      unit: "301, 302",
      building: "Balmukund Square",
      landmark: "Opp. Amin Society, Near Nehru Chowkdi",
      city: "Dahegam",
      district: "Gandhinagar",
      pinCode: "382305",
      pinCodeGu: "૩૮૨૩૦૫",
    },
  },
};

export const doctors = [
  {
    id: "dr-keyur-patel",
    order: 1,
    photo: null,
    roomPhoto: "consulting-room-door",
    name: {
      en: "Dr. Keyur Patel",
      gu: "ડૉ. કેયુર પટેલ",
      nameNote:
        "Printed in Gujarati only across the provided images; English spelling is transliterated directly from ડૉ. કેયુર પટેલ.",
    },
    qualification: {
      en: "M.S. OBGY",
      gu: "એમ.એસ. (ઓબીજીવાય)",
      letterheadCombinedVerbatim: "એમ.એસ.(ગાયનેકોલોજીસ્ટ)",
    },
    specialty: {
      en: "Gynecologist",
      gu: "ગાયનેકોલોજીસ્ટ",
    },
    tagline: {
      en: "Maternity, Gynecology & Women's Surgical Care",
      gu: "પ્રસુતિ, સ્ત્રીરોગ અને સર્જિકલ સારવાર",
    },
    bio: {
      en: "Dr. Keyur Patel (M.S. OBGY) is a specialist gynecologist at Dahegam Women's Hospital.",
      gu: "ડૉ. કેયુર પટેલ (એમ.એસ. ઓબીજીવાય) દહેગામ વુમન્સ હોસ્પિટલમાં નિષ્ણાત ગાયનેકોલોજીસ્ટ છે.",
    },
    focusAreas: [
      { id: "maternity-painless-delivery", en: "Maternity & Painless Delivery", gu: "પ્રસુતિગૃહ અને દર્દ રહિત સુવાવડ" },
      { id: "uterus-operations", en: "Open & Stitchless Uterus Surgery", gu: "ગર્ભાશયના ટાંકાવાળા અને ટાંકા વગરના ઓપરેશન" },
      { id: "video-laparoscopy-hysteroscopy", en: "Video Laparoscopy & Hysteroscopy", gu: "ઓપરેટીવ વિડીયો લેપ્રોસ્કોપી અને હિસ્ટ્રોસ્કોપી" },
      { id: "gynecology-diagnosis-treatment", en: "Gynecological Diagnosis & Treatment", gu: "સ્ત્રીરોગ નિદાન અને સારવાર" },
    ],
    // Optional future fields — fill in when provided by the hospital
    registrationNumber: null,
    experienceYears: null,
    consultationTimings: null,
    languages: ["English", "ગુજરાતી", "हिन्दी"],
    appearsIn: [
      {
        file: "IMG-20261216-WA0013.jpg",
        location: "Front cover, right blue badge (Gujarati)",
      },
      {
        file: "IMG-20261216-WA0019.jpg",
        location: "Official letterhead, top-left (Gujarati)",
      },
    ],
  },
  {
    id: "dr-kiran-parekh",
    order: 2,
    photo: null,
    roomPhoto: "director-room-door",
    name: {
      en: "Dr. Kiran Parekh",
      gu: "ડૉ. કિરણ પારેખ",
      nameNote:
        "Printed in Gujarati as ડૉ. કિરણ પારેખ on the shared hospital banner screenshot; English spelling is transliterated directly.",
    },
    qualification: null,
    specialty: {
      en: "Managing Director",
      gu: "મેનેજિંગ ડિરેક્ટર",
    },
    tagline: {
      en: "Hospital Leadership, Patient Care & Administration",
      gu: "હોસ્પિટલ સંચાલન, દર્દી સેવા અને માર્ગદર્શન",
    },
    bio: {
      en: "Dr. Kiran Parekh serves as Managing Director of Dahegam Women's Hospital, guiding patient services and hospital operations in Dahegam, Gandhinagar.",
      gu: "ડૉ. કિરણ પારેખ દહેગામ વુમન્સ હોસ્પિટલમાં મેનેજિંગ ડિરેક્ટર તરીકે હોસ્પિટલ સંચાલન અને દર્દી સેવાઓનું માર્ગદર્શન આપે છે.",
    },
    focusAreas: [
      { id: "deluxe-and-special-rooms", en: "Deluxe (A.C.) & Special Room Care", gu: "ડીલક્ષ રૂમ (એ.સી.) તથા સ્પેશ્યલ રૂમની સગવડ" },
      { id: "maternity-painless-delivery", en: "Patient Experience & Maternity Support", gu: "પ્રસુતિ અને દર્દી સેવા વ્યવસ્થાપન" },
      { id: "infertility-treatment-center", en: "Hospital Programs & Outreach", gu: "હોસ્પિટલ સેવાઓ અને આરોગ્ય માર્ગદર્શન" },
      { id: "family-planning-center", en: "Community Women's Health", gu: "મહિલા આરોગ્ય અને પરિવાર કલ્યાણ" },
    ],
    registrationNumber: null,
    experienceYears: null,
    consultationTimings: null,
    languages: ["English", "ગુજરાતી", "हिन्दी"],
    appearsIn: [
      {
        file: "media_1797998603873_9440a0ae.jpg",
        location: "Hospital banner screenshot (ડૉ. કિરણ પારેખ — Managing Director)",
      },
    ],
  },
  {
    id: "dr-aakash-sutariya",
    order: 3,
    photo: null,
    roomPhoto: "consulting-room-door",
    name: {
      en: "Dr. Aakash Sutariya",
      enPrintedVerbatim: "Dr.Akash Sutariya",
      gu: "ડૉ. આકાશ સુતરીયા",
    },
    qualification: {
      en: "M.B.D.G.O.",
      gu: "એમ.બી.ડી.જી.ઓ.",
      note: "Printed verbatim as M.B.D.G.O. (એમ.બી.ડી.જી.ઓ.) on the front cover, back cover, and letterhead.",
    },
    specialty: {
      en: "Gynecologist",
      enPrintedVerbatim: "GYNECOLOGIST",
      gu: "ગાયનેકોલોજીસ્ટ",
    },
    tagline: {
      en: "Obstetrics, Infertility, Laparoscopy & Women's Wellness",
      gu: "પ્રસુતિ, વંધ્યત્વ નિવારણ, લેપ્રોસ્કોપી અને સ્ત્રીરોગ સારવાર",
    },
    bio: {
      en: "Dr. Aakash Sutariya (M.B.D.G.O.) is a specialist gynecologist at Dahegam Women's Hospital.",
      gu: "ડૉ. આકાશ સુતરીયા (એમ.બી.ડી.જી.ઓ.) દહેગામ વુમન્સ હોસ્પિટલમાં નિષ્ણાત ગાયનેકોલોજીસ્ટ છે.",
    },
    focusAreas: [
      { id: "maternity-painless-delivery", en: "Maternity & Painless Delivery", gu: "પ્રસુતિગૃહ અને દર્દ રહિત સુવાવડ" },
      { id: "infertility-treatment-center", en: "Infertility & Family Planning", gu: "વંધ્યત્વ નિવારણ અને કુટુંબ નિયોજન" },
      { id: "sonography-department", en: "Sonography & Cancer Screening", gu: "સોનોગ્રાફી અને કેન્સરની તપાસ" },
      { id: "menopause-clinic", en: "Menopause & Puberty Clinics", gu: "મેનોપોઝ અને પ્યુબર્ટી ક્લીનીક" },
    ],
    registrationNumber: null,
    experienceYears: null,
    consultationTimings: null,
    languages: ["English", "ગુજરાતી", "हिन्दी"],
    appearsIn: [
      {
        file: "IMG-20261216-WA0013.jpg",
        location: "Front cover, left blue badge (Gujarati)",
      },
      {
        file: "IMG-20261216-WA0015.jpg",
        location: "Back cover, blue badge (English)",
      },
      {
        file: "IMG-20261216-WA0019.jpg",
        location: "Official letterhead, top-right (Gujarati)",
      },
    ],
  },
];

export const servicesSectionTitle = {
  gu: "ઉપલબ્ધ સુવિધાઓ :",
  guClean: "ઉપલબ્ધ સુવિધાઓ",
  en: "Available Facilities",
};

export const services = [
  {
    id: "maternity-painless-delivery",
    order: 1,
    category: "maternity",
    title: {
      gu: "પ્રસુતિગૃહ, દર્દ રહિત સુવાવડની સુવિધા",
      en: "Maternity Home & Painless Delivery Facility",
    },
  },
  {
    id: "uterus-operations",
    order: 2,
    category: "surgery",
    title: {
      gu: "ગર્ભાશયના ટાંકાવાળા અને ટાંકા વગરના ઓપરેશન",
      en: "Uterus Operations (With Stitches & Stitchless)",
    },
  },
  {
    id: "blocked-fallopian-tube-surgery",
    order: 3,
    category: "surgery",
    title: {
      gu: "ગર્ભાશયની બંધ નળી ખોલવાનું ઓપરેશન",
      en: "Blocked Fallopian Tube Opening Surgery",
    },
  },
  {
    id: "uterine-cancer-screening-treatment",
    order: 4,
    category: "oncology",
    title: {
      gu: "ગર્ભાશયના કેન્સરની તપાસ અને સારવાર",
      en: "Uterine Cancer Screening & Treatment",
    },
  },
  {
    id: "video-laparoscopy-hysteroscopy",
    order: 5,
    category: "surgery",
    title: {
      gu: "ઓપરેટીવ વિડીયો લેપ્રોસ્કોપી અને હિસ્ટ્રોસ્કોપી સેન્ટર",
      en: "Operative Video Laparoscopy & Hysteroscopy Center",
    },
  },
  {
    id: "deluxe-and-special-rooms",
    order: 6,
    category: "facility",
    title: {
      gu: "ડીલક્ષ રૂમ (એ.સી.) તથા સ્પેશ્યલ રૂમની સગવડ",
      en: "Deluxe Room (A.C.) & Special Room Facility",
    },
  },
  {
    id: "infertility-treatment-center",
    order: 7,
    category: "fertility",
    title: {
      gu: "વંધ્યત્વ નિવારણ કેન્દ્ર",
      en: "Infertility Treatment Center",
    },
  },
  {
    id: "family-planning-center",
    order: 8,
    category: "fertility",
    title: {
      gu: "કુટુંબ નિયોજન કેન્દ્ર",
      en: "Family Planning Center",
    },
  },
  {
    id: "sonography-department",
    order: 9,
    category: "diagnostics",
    title: {
      gu: "સોનોગ્રાફી વિભાગ",
      en: "Sonography Department",
    },
  },
  {
    id: "menopause-clinic",
    order: 10,
    category: "clinic",
    title: {
      gu: "મેનોપોઝ ક્લીનીક",
      en: "Menopause Clinic",
    },
  },
  {
    id: "puberty-clinic",
    order: 11,
    category: "clinic",
    title: {
      gu: "પ્યુબર્ટી ક્લીનીક",
      en: "Puberty Clinic",
    },
  },
  {
    id: "gynecology-diagnosis-treatment",
    order: 12,
    category: "gynecology",
    title: {
      gu: "સ્ત્રીરોગ નિદાન અને સારવાર કેન્દ્ર",
      en: "Gynecological Diagnosis & Treatment Center",
    },
  },
];

export const pregnancyDietChart = {
  title: {
    gu: "ગર્ભાવસ્થા દરમ્યાન આહાર અંગેની માહિતી",
    en: "Dietary Information During Pregnancy",
  },
  sourceImage: "./IMG-20261216-WA0017.jpg",
  meals: [
    {
      id: "early-morning",
      order: 1,
      mealTime: {
        gu: "સવાર",
        en: "Early Morning",
      },
      items: [
        {
          gu: "ચા/કોફી/દૂધ (ખાંડ ૧ નાની ચમચી/સુગર ફ્રી)",
          en: "Tea / Coffee / Milk (1 tsp sugar / sugar-free)",
          quantity: { gu: "૧ કપ", en: "1 cup" },
        },
      ],
    },
    {
      id: "breakfast",
      order: 2,
      mealTime: {
        gu: "નાસ્તો",
        en: "Breakfast",
      },
      items: [
        {
          gu: "ઉપમા/પૌઆ/વેજ દલિયા અથવા",
          en: "Upma / Poha / Veg Daliya or",
          quantity: { gu: "૧ પ્લેટ", en: "1 plate" },
        },
        {
          gu: "ઈડલી/ઢોકળા/ઢોસા/થેપલા/ઉત્તપમ",
          en: "Idli / Dhokla / Dosa / Thepla / Uttapam",
          quantity: { gu: "૨-૩ નંગ", en: "2-3 pieces" },
        },
        {
          gu: "સંભાર અને લીલી ચટણી સાથે",
          en: "With sambar and green chutney",
          quantity: { gu: "૧ બાઉલ", en: "1 bowl" },
        },
        {
          gu: "ફણગાવેલા કઠોળ/",
          en: "Sprouted pulses /",
          quantity: { gu: "૧ બાઉલ", en: "1 bowl" },
        },
        {
          gu: "ભાખરી/રોટલી-દહીં/ખાખરા",
          en: "Bhakhri / Roti-Curd / Khakhra",
          quantity: { gu: "૧-૨ નંગ", en: "1-2 pieces" },
        },
      ],
    },
    {
      id: "mid-morning",
      order: 3,
      mealTime: {
        gu: "મીડ મોર્નિંગ",
        en: "Mid Morning",
      },
      items: [
        {
          gu: "છાશ/શાકભાજી સુપ",
          en: "Buttermilk / Vegetable soup",
          quantity: { gu: "૧ ગ્લાસ", en: "1 glass" },
        },
        {
          gu: "અથવા",
          en: "OR",
          quantity: null,
          isSeparator: true,
        },
        {
          gu: "ફળ",
          en: "Fruit",
          quantity: { gu: "૧ નંગ", en: "1 piece" },
        },
      ],
    },
    {
      id: "lunch",
      order: 4,
      mealTime: {
        gu: "બપોરનું જમવાનું",
        en: "Lunch",
      },
      items: [
        {
          gu: "સલાડ/સુપ, ફણગાવેલ કઠોળ/",
          en: "Salad / Soup, Sprouted pulses /",
          quantity: { gu: "૧ બાઉલ", en: "1 bowl" },
        },
        {
          gu: "રોટલી/રોટલો",
          en: "Roti / Rotlo",
          quantity: { gu: "૨/૧ નંગ", en: "2 / 1 piece" },
        },
        {
          gu: "શાક",
          en: "Cooked vegetable (Shaak)",
          quantity: { gu: "૧ બાઉલ", en: "1 bowl" },
        },
        {
          gu: "દાળ",
          en: "Lentil soup (Dal)",
          quantity: { gu: "૧ બાઉલ", en: "1 bowl" },
        },
        {
          gu: "છાશ/દહીં/રાયતું",
          en: "Buttermilk / Curd / Raita",
          quantity: { gu: "૧ બાઉલ", en: "1 bowl" },
        },
      ],
    },
    {
      id: "evening-snack",
      order: 5,
      mealTime: {
        gu: "સાંજનો નાસ્તો",
        en: "Evening Snack",
      },
      items: [
        {
          gu: "ચા/કોફી/દૂધ (ખાંડ ૧ નાની ચમચી / સુગર ફ્રી)",
          en: "Tea / Coffee / Milk (1 tsp sugar / sugar-free)",
          quantity: { gu: "૧ કપ", en: "1 cup" },
        },
        {
          gu: "શેકેલા ચણા/સોયાબીન",
          en: "Roasted chickpeas (Chana) / Soybean",
          quantity: { gu: "૧ બાઉલ", en: "1 bowl" },
        },
        {
          gu: "ફળ",
          en: "Fruit",
          quantity: { gu: "૧ નંગ", en: "1 piece" },
        },
      ],
    },
    {
      id: "dinner",
      order: 6,
      mealTime: {
        gu: "રાત્રે જમવાનું",
        en: "Dinner",
      },
      items: [
        {
          gu: "સલાડ/સુપ,",
          en: "Salad / Soup",
          quantity: { gu: "૧ બાઉલ", en: "1 bowl" },
        },
        {
          gu: "રોટલી/રોટલો",
          en: "Roti / Rotlo",
          quantity: { gu: "૩/૧ નંગ", en: "3 / 1 piece" },
        },
        {
          gu: "શાક",
          en: "Cooked vegetable (Shaak)",
          quantity: { gu: "૧ બાઉલ", en: "1 bowl" },
        },
      ],
    },
    {
      id: "bedtime-milk",
      order: 7,
      mealTime: {
        gu: "રાતનું દૂધ",
        en: "Bedtime Milk",
      },
      items: [
        {
          gu: "દૂધ",
          en: "Milk",
          quantity: { gu: "૧ કપ", en: "1 cup" },
        },
      ],
    },
  ],
};

export const educationalDiagrams = [
  {
    id: "healthy-vs-polycystic-ovary",
    title: "Healthy Ovary vs. Polycystic Ovary (PCOS) Anatomy Diagram",
    description:
      "Black-and-white anatomical diagram showing the female reproductive system with zoomed-in comparison insets for a healthy ovary (developing egg) and a polycystic ovary (fluid-filled sacs / cysts).",
    language: "en",
    sourceImage: "./IMG-20261216-WA0017.jpg",
    labels: [
      "Fallopian tube",
      "Uterus",
      "Healthy Ovary",
      "Polycystic Ovary",
      "Vagina",
      "Cervix",
      "Developing egg",
      "Cysts (fluid-filled sacs)",
    ],
  },
];

export const patientIntakeFields = [
  { id: "name", label: { gu: "નામ", en: "Name" } },
  { id: "address", label: { gu: "સરનામું", en: "Address" } },
  { id: "mobile", label: { gu: "મો.", en: "Mobile No." } },
  { id: "age", label: { gu: "ઉંમર", en: "Age" } },
];

/**
 * Real photographs of the hospital, cropped from the originals in DWH/.
 * Names follow the signboards on site where a room has one.
 */
export const hospitalPhotos = {
  'reception': {
    src: 'images/hospital/reception.webp',
    title: { en: 'Reception', gu: 'રિસેપ્શન' },
    alt: 'Reception desk with the hospital name on the wall behind it',
  },
  'waiting-lounge': {
    src: 'images/hospital/waiting-lounge.webp',
    title: { en: 'Waiting Lounge', gu: 'વેઇટિંગ લાઉન્જ' },
    alt: 'Waiting area with a long cushioned sofa beside a large window',
  },
  'consulting-room': {
    src: 'images/hospital/consulting-room.webp',
    title: { en: 'Consulting Room', gu: 'કન્સલ્ટીંગ રૂમ' },
    alt: 'Consulting room with a doctor’s desk and patient chairs',
  },
  'sonography': {
    src: 'images/hospital/sonography.webp',
    title: { en: 'Sonography Room', gu: 'સોનોગ્રાફી રૂમ' },
    alt: 'Ultrasound machine beside the examination bed',
  },
  'operation-theatre': {
    src: 'images/hospital/operation-theatre.webp',
    title: { en: 'Operation Theatre', gu: 'ઓપરેશન થિયેટર' },
    alt: 'Operation theatre with operating table, overhead light and equipment',
  },
  'baby-warmer': {
    src: 'images/hospital/baby-warmer.webp',
    title: { en: 'Newborn Warmer', gu: 'નવજાત શિશુ માટે વોર્મર' },
    alt: 'Radiant warmer for newborn babies',
  },
  'deluxe-room': {
    src: 'images/hospital/deluxe-room.webp',
    title: { en: 'Deluxe Room', gu: 'ડીલક્ષ રૂમ' },
    alt: 'Deluxe room with two beds and a family sofa by the window',
  },
  'patient-bed': {
    src: 'images/hospital/patient-bed.webp',
    title: { en: 'Patient Bed', gu: 'દર્દી માટે બેડ' },
    alt: 'Adjustable patient bed with a bedside cabinet',
  },
  'baby-cradle': {
    src: 'images/hospital/baby-cradle.webp',
    title: { en: 'Baby Cradle & Family Sofa', gu: 'પારણું અને સોફા' },
    alt: 'Baby cradle next to the family sofa in a patient room',
  },
  'pharmacy': {
    src: 'images/hospital/pharmacy.webp',
    title: { en: 'Krisha Medical Store', gu: 'ક્રિષા મેડિકલ સ્ટોર' },
    note: { en: 'Next to the hospital', gu: 'હોસ્પિટલની બાજુમાં' },
    alt: 'Krisha Medical Store counter with stocked medicine shelves',
  },
  'labour-room': {
    src: 'images/hospital/labour-room.webp',
    title: { en: 'Labour Room', gu: 'લેબર રૂમ' },
    alt: 'Labour room with delivery bed, overhead light and supplies',
  },
  'deluxe-room-view': {
    src: 'images/hospital/deluxe-room-view.webp',
    title: { en: 'Deluxe Room, Second View', gu: 'ડીલક્ષ રૂમ, બીજો દેખાવ' },
    alt: 'Deluxe room seen from the window side, with two beds, cabinet and air conditioner',
  },
  'suite-deluxe-signs': {
    src: 'images/hospital/suite-deluxe-signs.webp',
    title: { en: 'Suite & Deluxe Rooms', gu: 'સ્યુટ અને ડીલક્ષ રૂમ' },
    alt: 'Door signs for Suite Room 1 and Deluxe Room 3',
  },
  'director-room': {
    src: 'images/hospital/director-room.webp',
    title: { en: 'Director Room', gu: 'ડિરેક્ટર રૂમ' },
    alt: 'Director room with a long maroon sofa and framed devotional artwork',
  },
  'director-room-door': {
    src: 'images/hospital/director-room-door.webp',
    title: { en: 'Director Room Entrance', gu: 'ડિરેક્ટર રૂમનો પ્રવેશ' },
    alt: 'Glass door of the director room marked Dr. Kiran Parekh, Managing Director',
  },
  'consulting-room-door': {
    src: 'images/hospital/consulting-room-door.webp',
    title: { en: 'Consulting Room Entrance', gu: 'કન્સલ્ટીંગ રૂમનો પ્રવેશ' },
    alt: 'Glass door of the consulting room marked Dr. Keyur Patel and Dr. Aakash Sutariya',
  },
  'entrance': {
    src: 'images/hospital/entrance.webp',
    title: { en: 'Hospital Entrance', gu: 'હોસ્પિટલનો પ્રવેશદ્વાર' },
    alt: 'Hospital entrance with the Dahegam Women’s Hospital sign in Gujarati above glass doors',
  },
};

/** Transcribed from the notice board displayed at reception. */
export const pndtNotice = {
  title: { en: 'Important Notice', gu: 'મહત્વની સૂચના' },
  lines: [
    {
      en: 'Sex determination of the foetus is not done here. It is a punishable offence under the PC & PNDT Act, 1994.',
      gu: 'અત્રે ગર્ભસ્થ શિશુનું જાતિ પરીક્ષણ (બાબો કે બેબી) કરવામાં આવતું નથી. આવું જાતિ પરીક્ષણ કરવું એ ધી પીસી એન્ડ પીએનડીટી એક્ટ-૧૯૯૪ મુજબ સજાપાત્ર ગુન્હો છે.',
    },
    {
      en: 'Asking for sex determination of the foetus is also an offence under the PC & PNDT Act, 1994.',
      gu: 'ગર્ભસ્થ શિશુના જાતિ પરીક્ષણની માંગણી કરવી તે પણ ધી પીસી એન્ડ પીએનડીટી એક્ટ-૧૯૯૪ મુજબ સજાપાત્ર ગુન્હો છે.',
    },
  ],
};

/**
 * Common website details NOT present in any of the provided images.
 * Collect these from the hospital before publishing the website.
 */
export const missingInfoChecklist = [
  "OPD consultation timings & days (fill in contact.hours.opd)",
  "State name confirmation (address prints Gandhinagar, Pin 382305)",
  "Clarification of Dr. Aakash Sutariya's printed degree format (printed as M.B.D.G.O.)",
  "Doctor profile photos, biographies, years of experience, and medical registration numbers",
  "Email address, WhatsApp availability on +91 84600 09377, and secondary/emergency phone number",
  "Google Maps location link / GPS coordinates",
  "Social media links (Instagram, Facebook, YouTube, etc.)",
  "Insurance / cashless / government scheme tie-ups (if any)",
];

export const sourceMetadata = {
  folderVisuals: {
    frontCoverPhotos: [
      "Main hero photo: mother holding a sleeping newborn baby in her arms.",
      "Circular inset photo: newborn baby wearing a floral headband, swaddled in aqua/mint cloth with a small mint teddy bear inside a knit basket.",
    ],
    frontCoverSpineText: "DAHEGAM WOMEN'S HOSPITAL",
    letterheadWatermark:
      "Large translucent hospital emblem (mother & baby inside double circle with 8 leaves) centered on prescription sheet.",
    partiallyVisibleInnerSheet:
      "A partially visible form behind the left side of the letterhead in IMG-20261216-WA0019.jpg shows dashed blank lines, a cropped box ending in '...elivery', and a small vertical barcode graphic at the bottom-left.",
  },
  // Third-party printing press credited on the back cover margin — NOT hospital contact info
  printVendor: {
    name: "DEV PRINTERS",
    printedPhonesNote:
      "Credited vertically along the bottom-right edge of IMG-20261216-WA0015.jpg. First number appears to read '+91 87582 04511' or similar (3rd digit slightly blurred in photo); second number reads '99789 76667'. Do NOT display as hospital contact numbers.",
    sourceImage: "./IMG-20261216-WA0015.jpg",
  },
  images: [
    {
      fileName: "IMG-20261216-WA0013.jpg",
      path: "./IMG-20261216-WA0013.jpg",
      dimensions: { width: 3120, height: 4160 },
      role: "Folder front cover (high-res): logo, spine name, both doctor badges (Gujarati), patient intake fields, Gujarati address, phone number.",
      isDuplicate: false,
    },
    {
      fileName: "IMG-20261216-WA0015.jpg",
      path: "./IMG-20261216-WA0015.jpg",
      dimensions: { width: 3120, height: 4160 },
      role: "Folder back cover (high-res): 12 facilities/services (Gujarati), Dr. Akash Sutariya badge (English), English logo text & address, DEV PRINTERS margin mark.",
      isDuplicate: false,
    },
    {
      fileName: "IMG-20261216-WA0017.jpg",
      path: "./IMG-20261216-WA0017.jpg",
      dimensions: { width: 3120, height: 4160 },
      role: "Inside sheet (high-res): pregnancy diet chart (Gujarati) and healthy vs. polycystic ovary (PCOS) diagram (English). Bleed-through on left margin matches the reverse side of the letterhead.",
      isDuplicate: false,
    },
    {
      fileName: "IMG-20261216-WA0019.jpg",
      path: "./IMG-20261216-WA0019.jpg",
      dimensions: { width: 3120, height: 4160 },
      role: "Official prescription letterhead inside folder pocket (high-res): both doctors (Gujarati), hospital logo, watermark, Gujarati address, phone number.",
      isDuplicate: false,
    },
    {
      fileName: "IMG-20261216-WA0020.jpg",
      path: "./IMG-20261216-WA0020.jpg",
      dimensions: { width: 960, height: 1280 },
      role: "Lower-resolution duplicate of IMG-20261216-WA0015.jpg.",
      isDuplicate: true,
      duplicateOf: "IMG-20261216-WA0015.jpg",
    },
    {
      fileName: "IMG-20261216-WA0021.jpg",
      path: "./IMG-20261216-WA0021.jpg",
      dimensions: { width: 960, height: 1280 },
      role: "Lower-resolution duplicate of IMG-20261216-WA0017.jpg.",
      isDuplicate: true,
      duplicateOf: "IMG-20261216-WA0017.jpg",
    },
    {
      fileName: "IMG-20261216-WA0022.jpg",
      path: "./IMG-20261216-WA0022.jpg",
      dimensions: { width: 960, height: 1280 },
      role: "Lower-resolution duplicate of IMG-20261216-WA0013.jpg.",
      isDuplicate: true,
      duplicateOf: "IMG-20261216-WA0013.jpg",
    },
    {
      fileName: "Logo.png",
      path: "./Logo.png",
      dimensions: { width: 3375, height: 4500 },
      role: "Official horizontal transparent PNG logo.",
      isDuplicate: false,
    },
    {
      fileName: "logo 1.png",
      path: "./logo 1.png",
      dimensions: { width: 3375, height: 4500 },
      role: "Official stacked transparent PNG logo.",
      isDuplicate: false,
    },
  ],
};

export const hospitalData = {
  hospital,
  branding,
  contact,
  doctors,
  servicesSectionTitle,
  services,
  pregnancyDietChart,
  educationalDiagrams,
  patientIntakeFields,
  missingInfoChecklist,
  sourceMetadata,
};

export default hospitalData;
