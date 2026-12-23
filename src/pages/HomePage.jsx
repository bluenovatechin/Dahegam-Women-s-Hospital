import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Clock, MapPin, Phone, Sparkles } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { contact, doctors, hospital, pregnancyDietChart, services } from '../../data.js';
import { DoctorCard } from '../components/DoctorCard.jsx';
import { LotusDivider, SubtleMandalaRing } from '../components/IndianMotifs.jsx';
import { PhotoCard } from '../components/PhotoCard.jsx';
import { PageTransition, Reveal, StaggerGroup, StaggerItem } from '../components/Reveal.jsx';
import { ServiceIcon } from '../components/ServiceIcon.jsx';
import { getGuideByService, servicePath } from '../content/treatmentGuides.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import { asset } from '../utils/asset.js';

const FEATURED_SERVICE_IDS = [
  'maternity-painless-delivery',
  'video-laparoscopy-hysteroscopy',
  'uterus-operations',
  'infertility-treatment-center',
  'sonography-department',
  'uterine-cancer-screening-treatment',
];

const PREVIEW_PHOTO_IDS = ['deluxe-room', 'reception', 'waiting-lounge', 'operation-theatre', 'baby-warmer'];

export function HomePage() {
  const { lang, t } = useLanguage();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 28]);

  const featuredServices = services.filter((s) => FEATURED_SERVICE_IDS.includes(s.id));

  const trustHighlights = [
    {
      value: '03',
      label: { en: 'Doctors & Leadership', gu: 'ડૉક્ટર્સ અને મેનેજમેન્ટ' },
    },
    {
      value: '12',
      label: { en: 'Women’s Health Facilities', gu: 'ઉપલબ્ધ સુવિધાઓ' },
    },
    {
      value: '07',
      label: { en: 'Daily Antenatal Diet Slots', gu: 'ગર્ભાવસ્થા આહાર માર્ગદર્શિકા' },
    },
    {
      value: 'EN · ગુજ',
      label: { en: 'Bilingual Patient Care', gu: 'દ્વિભાષી માર્ગદર્શન' },
    },
  ];

  return (
    <PageTransition>
      {/* HERO SECTION */}
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-white pt-28 pb-16 sm:pt-34 sm:pb-24 lg:min-h-[92vh] lg:flex lg:items-center"
      >
        {/* Ultra-light ambient botanical wash & rotating mandala hairline */}
        <div
          className="pointer-events-none absolute top-0 right-0 h-[560px] w-[560px] -translate-y-24 translate-x-28 rounded-full bg-gradient-to-br from-[#EFF7F8]/90 via-[#EBF2EC]/60 to-transparent blur-3xl"
          aria-hidden="true"
        />
        <motion.div
          style={{ rotate: ringRotate }}
          className="pointer-events-none absolute -right-28 top-16 h-[460px] w-[460px] opacity-75 sm:h-[580px] sm:w-[580px]"
          aria-hidden="true"
        >
          <SubtleMandalaRing className="h-full w-full" />
        </motion.div>

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
          {/* Left Copy Column */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#DCE8E0] bg-[#F5F9F6] px-4 py-1.5 text-xs font-medium text-[#184A20]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#C2A46C]" />
              <span>
                {lang === 'en'
                  ? 'Dahegam, Gandhinagar · Maternity & Gynecology'
                  : 'દહેગામ, ગાંધીનગર · પ્રસુતિ અને સ્ત્રીરોગ'}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.08 }}
              className="font-display mt-6 text-4xl font-semibold leading-[1.08] tracking-tight text-[#142018] sm:text-5xl lg:text-[62px]"
            >
              {lang === 'en' ? (
                <>
                  Graceful Care for <span className="italic text-[#184A20]">Every Chapter</span> of
                  Womanhood
                </>
              ) : (
                <>
                  સ્ત્રી આરોગ્યના <span className="text-[#184A20]">દરેક તબક્કા માટે</span> વિશ્વસનીય
                  અને સંવેદનશીલ સારવાર
                </>
              )}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16 }}
              className="mt-4 font-gu text-base font-medium text-[#3E8E97]"
            >
              {lang === 'en' ? hospital.name.gu : hospital.name.en}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-[#526158] sm:text-[17px]"
            >
              {t(hospital.summary)}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href={contact.phone.telHref}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#184A20] px-7 py-3.5 text-sm font-medium text-white shadow-[0_14px_30px_-10px_rgba(24,74,32,0.5)] transition-all hover:bg-[#113517] hover:-translate-y-0.5"
              >
                <Phone className="h-4 w-4 transition-transform group-hover:rotate-12" />
                <span>
                  {lang === 'en' ? 'Call' : 'કૉલ કરો'} {contact.phone.display}
                </span>
              </a>

              <Link
                to="/services"
                className="group inline-flex items-center gap-2 rounded-full border border-[#D4E0D8] bg-white px-7 py-3.5 text-sm font-medium text-[#184A20] transition-all hover:border-[#184A20] hover:bg-[#F5F9F6]"
              >
                <span>{lang === 'en' ? 'Explore Facilities' : 'ઉપલબ્ધ સુવિધાઓ જુઓ'}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>

            {/* Emergency availability */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.36 }}
              className="mt-7 flex items-center gap-2 text-sm font-semibold text-[#184A20]"
            >
              <Clock className="h-4 w-4 shrink-0 text-[#3E8E97]" />
              <span>{t(contact.hours.emergency)}</span>
            </motion.p>

            {/* Subtle location micro-note */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-3 flex items-start gap-2 text-xs text-[#67766C]"
            >
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#409FCB]" />
              <span>
                {contact.address.parts.unit}, {contact.address.parts.building},{' '}
                {contact.address.parts.landmark}, {contact.address.parts.city} —{' '}
                {contact.address.parts.pinCode}
              </span>
            </motion.div>
          </div>

          {/* Right Visual Arch Column */}
          <div className="relative lg:col-span-6 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.88, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
              className="relative w-full max-w-[460px]"
            >
              {/* Decorative offset hairline arch inspired by Indian jharokha geometry */}
              <div
                className="pointer-events-none absolute -top-4 -right-4 bottom-4 left-4 arch-frame border border-[#C2A46C]/45"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden arch-frame border border-[#E3EAE5] bg-[#F5F9F6] shadow-[0_30px_70px_-30px_rgba(24,74,32,0.28)] aspect-[3/4]">
                <motion.img
                  style={{ y: imageY }}
                  src={asset('images/hero-mother-baby.jpg')}
                  alt="Indian mother cradling her newborn at Dahegam Women's Hospital"
                  className="h-[112%] w-full object-cover object-center -mt-[4%]"
                />
              </div>

              {/* Minimal floating white credential chip */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.45 }}
                className="absolute -bottom-5 -left-4 sm:-left-8 flex items-center gap-3.5 rounded-2xl border border-[#E3EAE5] bg-white/95 backdrop-blur-md px-4.5 py-3.5 shadow-[0_18px_40px_-20px_rgba(24,74,32,0.25)]"
              >
                <img
                  src={asset('images/emblem-mark.png')}
                  alt=""
                  className="h-10 w-10 object-contain shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-[#184A20]">
                    {lang === 'en' ? 'Dedicated Women’s Care' : 'મહિલા આરોગ્ય કેન્દ્ર'}
                  </p>
                  <p className="text-[11px] text-[#526158]">
                    {lang === 'en'
                      ? 'Dr. Keyur Patel · Dr. Kiran Parekh · Dr. Aakash Sutariya'
                      : 'ડૉ. કેયુર પટેલ · ડૉ. કિરણ પારેખ · ડૉ. આકાશ સુતરીયા'}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-y border-[#E3EAE5] bg-[#FAFBFA]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <StaggerGroup className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {trustHighlights.map((stat) => (
              <StaggerItem key={stat.value} className="text-center">
                <p className="font-display text-3xl font-semibold text-[#184A20] sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-xs font-medium text-[#526158] sm:text-sm">
                  {t(stat.label)}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* FEATURED SERVICES */}
      <section className="relative bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#3E8E97]">
              {lang === 'en' ? 'Available Facilities' : 'ઉપલબ્ધ સુવિધાઓ'}
            </p>
            <h2 className="font-display mt-3 text-3xl font-semibold text-[#142018] sm:text-5xl">
              {lang === 'en'
                ? 'Thoughtful, Comprehensive Women’s Care'
                : 'સંપૂર્ણ અને આધુનિક સ્ત્રીરોગ સુવિધાઓ'}
            </h2>
            <LotusDivider className="my-5" />
            <p className="text-sm leading-relaxed text-[#526158] sm:text-base">
              {lang === 'en'
                ? 'Twelve dedicated facilities spanning maternity, painless delivery, gynecological surgery, fertility, diagnostics, and life-stage clinics.'
                : 'પ્રસુતિ, દર્દ રહિત સુવાવડ, ઓપરેશન, વંધ્યત્વ નિવારણ, સોનોગ્રાફી અને ખાસ ક્લીનીક સહિત ૧૨ ઉપલબ્ધ સુવિધાઓ.'}
            </p>
          </Reveal>

          <StaggerGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service) => (
              <StaggerItem key={service.id}>
                <Link
                  to={servicePath(service.id)}
                  className="group flex h-full flex-col rounded-[1.75rem] border border-[#E6ECE8] bg-white p-7 transition-all duration-400 hover:-translate-y-1 hover:border-[#64B1B9] hover:shadow-[0_18px_45px_-28px_rgba(24,74,32,0.22)]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F2F7F4] text-[#184A20] transition-colors duration-300 group-hover:bg-[#184A20] group-hover:text-white">
                    <ServiceIcon id={service.id} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 text-lg font-semibold leading-snug text-[#142018] group-hover:text-[#184A20] transition-colors">
                    {t(service.title)}
                  </h3>
                  <p className="font-gu mt-2 text-xs text-[#6E7E74]">
                    {lang === 'en' ? service.title.gu : service.title.en}
                  </p>
                  <div className="mt-auto pt-6 inline-flex items-center gap-1 text-xs font-semibold text-[#3E8E97] opacity-85 group-hover:opacity-100">
                    <span>
                      {getGuideByService(service.id)
                        ? lang === 'en'
                          ? 'Read more'
                          : 'વધુ વાંચો'
                        : lang === 'en'
                          ? 'View all 12 facilities'
                          : 'તમામ સુવિધાઓ જુઓ'}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <Reveal className="mt-12 text-center">
            <Link
              to="/services"
              className="group inline-flex items-center gap-2 rounded-full border border-[#184A20] bg-white px-7 py-3 text-sm font-medium text-[#184A20] transition-all hover:bg-[#184A20] hover:text-white"
            >
              <span>
                {lang === 'en' ? 'View All 12 Facilities' : 'તમામ ૧૨ સુવિધાઓ જુઓ'}
              </span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* DOCTORS PREVIEW */}
      <section className="relative overflow-hidden border-y border-[#E3EAE5] bg-[#FAFBFA] py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-jaali opacity-50" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#3E8E97]">
                {lang === 'en' ? 'Medical Leadership' : 'અમારા નિષ્ણાત ડૉક્ટર્સ'}
              </p>
              <h2 className="font-display mt-3 text-3xl font-semibold text-[#142018] sm:text-5xl">
                {lang === 'en' ? 'Meet Our Specialists' : 'અનુભવી ગાયનેકોલોજીસ્ટ'}
              </h2>
            </div>
            <Link
              to="/doctors"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#184A20] hover:text-[#3E8E97] transition-colors"
            >
              <span>{lang === 'en' ? 'Full Profiles' : 'સંપૂર્ણ પરિચય'}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <StaggerGroup className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {doctors.map((doctor) => (
              <StaggerItem key={doctor.id}>
                <DoctorCard doctor={doctor} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* PREGNANCY CARE & DIET PREVIEW */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[2rem] border border-[#E3EAE5] shadow-[0_24px_60px_-30px_rgba(24,74,32,0.22)]">
              <img
                src={asset('images/pregnancy-nutrition.jpg')}
                alt="Healthy Indian vegetarian pregnancy nutrition"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#3E8E97]">
              {lang === 'en' ? 'Patient Guidance' : 'દર્દી માર્ગદર્શન'}
            </p>
            <h2 className="font-display mt-3 text-3xl font-semibold text-[#142018] sm:text-4xl lg:text-5xl">
              {t(pregnancyDietChart.title)}
            </h2>
            <LotusDivider align="left" className="my-5" />
            <p className="text-base leading-relaxed text-[#526158]">
              {lang === 'en'
                ? 'Explore our structured 7-slot daily pregnancy nutrition guide directly from the hospital handbook.'
                : 'હોસ્પિટલની માર્ગદર્શિકા મુજબ સવારથી રાત સુધીનો સંપૂર્ણ ૭-ભાગનો ગર્ભાવસ્થા આહાર ચાર્ટ.'}
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                to="/patient-care"
                className="group inline-flex items-center gap-2 rounded-full bg-[#184A20] px-7 py-3.5 text-sm font-medium text-white transition-all hover:bg-[#113517]"
              >
                <span>
                  {lang === 'en' ? 'Open Diet Chart' : 'આહાર ચાર્ટ જુઓ'}
                </span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* HOSPITAL PHOTOS PREVIEW */}
      <section className="border-y border-[#E3EAE5] bg-[#FAFBFA] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#3E8E97]">
                {lang === 'en' ? 'Hospital Photos' : 'હોસ્પિટલના ફોટા'}
              </p>
              <h2 className="font-display mt-3 text-3xl font-semibold text-[#142018] sm:text-5xl">
                {lang === 'en' ? 'See Where You Will Be Cared For' : 'અમારી હોસ્પિટલ જુઓ'}
              </h2>
            </div>
            <Link
              to="/about"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#184A20] hover:text-[#3E8E97] transition-colors"
            >
              <span>{lang === 'en' ? 'More Hospital Photos' : 'વધુ ફોટા જુઓ'}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <StaggerGroup className="mt-12 grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-6 sm:gap-y-8 lg:grid-cols-4">
            {PREVIEW_PHOTO_IDS.map((id, idx) => (
              <StaggerItem key={id} className={idx === 0 ? 'col-span-2 lg:row-span-2' : ''}>
                <PhotoCard id={id} fill={idx === 0} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* VISIT & CALL BANNER */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#184A20] px-7 py-14 text-center text-white shadow-[0_28px_70px_-30px_rgba(24,74,32,0.55)] sm:px-14 sm:py-20">
            <div
              className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#64B1B9]/20 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#409FCB]/20 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative mx-auto max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#9ED4DA]">
                {lang === 'en' ? 'Dahegam · Gandhinagar' : 'દહેગામ · ગાંધીનગર'}
              </p>
              <h2 className="font-display mt-4 text-3xl font-semibold sm:text-5xl">
                {lang === 'en'
                  ? 'Here to Care for You & Your Family'
                  : 'આપના અને આપના પરિવારના આરોગ્ય માટે'}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
                {lang === 'en' ? contact.address.en.full : contact.address.gu.full}
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <a
                  href={contact.phone.telHref}
                  className="inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#184A20] shadow-lg transition-transform hover:-translate-y-0.5"
                >
                  <Phone className="h-4 w-4 text-[#409FCB]" />
                  <span className="tabular-nums">{contact.phone.display}</span>
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-medium text-white backdrop-blur-xs transition-colors hover:bg-white/20"
                >
                  <span>{lang === 'en' ? 'Patient Inquiry Form' : 'સંપર્ક ફોર્મ'}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </PageTransition>
  );
}
