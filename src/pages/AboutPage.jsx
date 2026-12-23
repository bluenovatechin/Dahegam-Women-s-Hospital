import { BedDouble, CheckCircle2, HeartHandshake, Leaf, ShieldCheck } from 'lucide-react';
import { hospital, hospitalPhotos } from '../../data.js';
import { LotusDivider } from '../components/IndianMotifs.jsx';
import { PageHeader } from '../components/PageHeader.jsx';
import { PhotoGallery } from '../components/PhotoGallery.jsx';
import { PageTransition, Reveal, StaggerGroup, StaggerItem } from '../components/Reveal.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { asset } from '../utils/asset.js';

const GALLERY_PHOTO_IDS = [
  'reception',
  'entrance',
  'waiting-lounge',
  'consulting-room-door',
  'consulting-room',
  'director-room-door',
  'director-room',
  'sonography',
  'labour-room',
  'operation-theatre',
  'baby-warmer',
  'suite-deluxe-signs',
  'deluxe-room',
  'deluxe-room-view',
  'patient-bed',
  'baby-cradle',
  'pharmacy',
];

export function AboutPage() {
  const { lang, t } = useLanguage();

  const pillars = [
    {
      icon: HeartHandshake,
      title: { en: 'Compassionate Maternity', gu: 'સંવેદનશીલ પ્રસુતિ સેવા' },
      text: {
        en: 'Supportive maternity care including painless delivery facilities designed for mother and newborn comfort.',
        gu: 'માતા અને નવજાત શિશુની સુવિધા માટે દર્દ રહિત સુવાવડ સહિતની પ્રસુતિ સેવા.',
      },
    },
    {
      icon: ShieldCheck,
      title: { en: 'Modern Surgical Precision', gu: 'આધુનિક ઓપરેશન સુવિધા' },
      text: {
        en: 'Operative video laparoscopy, hysteroscopy, stitchless and open uterus surgeries, and tubal opening procedures.',
        gu: 'ઓપરેટીવ વિડીયો લેપ્રોસ્કોપી, હિસ્ટ્રોસ્કોપી અને ગર્ભાશયના ટાંકાવાળા તથા ટાંકા વગરના ઓપરેશન.',
      },
    },
    {
      icon: Leaf,
      title: { en: 'Care Across Every Age', gu: 'જીવનના દરેક તબક્કાની સંભાળ' },
      text: {
        en: 'Dedicated puberty clinic, fertility & family planning guidance, sonography, cancer screening, and menopause clinic.',
        gu: 'પ્યુબર્ટી ક્લીનીક, વંધ્યત્વ નિવારણ, કુટુંબ નિયોજન, સોનોગ્રાફી અને મેનોપોઝ ક્લીનીક.',
      },
    },
  ];

  return (
    <PageTransition>
      <PageHeader
        eyebrow={lang === 'en' ? 'About The Hospital' : 'હોસ્પિટલ પરિચય'}
        title={t(hospital.name)}
        subtitle={t(hospital.specialty)}
      />

      {/* Suite & Care Vision */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#3E8E97]">
              {lang === 'en' ? 'Calm & Dignified Environment' : 'શાંત અને આરામદાયક વાતાવરણ'}
            </p>
            <h2 className="font-display mt-3 text-3xl font-semibold text-[#142018] sm:text-5xl">
              {lang === 'en'
                ? 'Designed for Comfort, Privacy & Healing'
                : 'આરામ, ગોપનીયતા અને સ્વાસ્થ્ય માટે સમર્પિત'}
            </h2>
            <LotusDivider align="left" className="my-5" />
            <p className="text-base leading-relaxed text-[#526158]">
              {t(hospital.summary)}
            </p>

            <div className="mt-8 space-y-3">
              {[
                {
                  en: 'Deluxe Room (A.C.) facility for restful recovery',
                  gu: 'ડીલક્ષ રૂમ (એ.સી.) ની આરામદાયક સગવડ',
                },
                {
                  en: 'Dedicated Special Room accommodation',
                  gu: 'સ્પેશ્યલ રૂમની સગવડ',
                },
                {
                  en: 'Bilingual patient communication & diet guidance (English & Gujarati)',
                  gu: 'ગુજરાતી અને અંગ્રેજીમાં સરળ દર્દી માર્ગદર્શન અને આહાર ચાર્ટ',
                },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 text-sm text-[#314037]">
                  <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#184A20]" />
                  <span>{t(item)}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[2rem] border border-[#E3EAE5] shadow-[0_24px_60px_-30px_rgba(24,74,32,0.22)]">
              <img
                src={asset(hospitalPhotos['deluxe-room'].src)}
                alt={hospitalPhotos['deluxe-room'].alt}
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-2xl border border-white/60 bg-white/90 px-4 py-3 backdrop-blur-md">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EBF2EC] text-[#184A20]">
                  <BedDouble className="h-4 w-4" />
                </span>
                <p className="text-xs font-medium text-[#142018]">
                  {lang === 'en'
                    ? 'Deluxe Room at our hospital. Deluxe (A.C.) & Special Room facilities available.'
                    : 'ડીલક્ષ રૂમ (એ.સી.) તથા સ્પેશ્યલ રૂમની સગવડ ઉપલબ્ધ છે.'}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Hospital Photo Gallery */}
      <section className="border-t border-[#E3EAE5] bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#3E8E97]">
              {lang === 'en' ? 'Hospital Photos' : 'હોસ્પિટલના ફોટા'}
            </p>
            <h2 className="font-display mt-3 text-3xl font-semibold text-[#142018] sm:text-5xl">
              {lang === 'en' ? 'A Look Around the Hospital' : 'હોસ્પિટલની અંદરની ઝલક'}
            </h2>
            <LotusDivider className="my-5" />
            <p className="text-sm leading-relaxed text-[#526158] sm:text-base">
              {lang === 'en'
                ? 'Photographed at our hospital in Balmukund Square. Select any photo to enlarge it.'
                : 'બાલમુકુંદ સ્ક્વેર સ્થિત અમારી હોસ્પિટલના ફોટા. મોટો જોવા માટે ફોટા પર ક્લિક કરો.'}
            </p>
          </Reveal>

          <PhotoGallery ids={GALLERY_PHOTO_IDS} />
        </div>
      </section>

      {/* Care Pillars */}
      <section className="border-t border-[#E3EAE5] bg-[#FAFBFA] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerGroup className="grid gap-7 md:grid-cols-3">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <StaggerItem key={pillar.title.en}>
                  <div className="h-full rounded-[2rem] border border-[#E3EAE5] bg-white p-8">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EFF7F8] text-[#184A20]">
                      <Icon className="h-5 w-5" strokeWidth={1.7} />
                    </span>
                    <h3 className="font-display mt-6 text-2xl font-semibold text-[#142018]">
                      {t(pillar.title)}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#526158]">{t(pillar.text)}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>
    </PageTransition>
  );
}
