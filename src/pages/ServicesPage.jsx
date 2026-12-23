import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { contact, services, servicesSectionTitle } from '../../data.js';
import { LotusDivider } from '../components/IndianMotifs.jsx';
import { PageHeader } from '../components/PageHeader.jsx';
import { PhotoCard } from '../components/PhotoCard.jsx';
import { PndtNotice } from '../components/PndtNotice.jsx';
import { PageTransition, Reveal, StaggerGroup, StaggerItem } from '../components/Reveal.jsx';
import { ServiceIcon } from '../components/ServiceIcon.jsx';
import { getGuideByService, servicePath } from '../content/treatmentGuides.js';
import { useLanguage } from '../context/LanguageContext.jsx';

const CATEGORY_LABELS = {
  all: { en: 'All Facilities', gu: 'તમામ સુવિધાઓ' },
  maternity: { en: 'Maternity', gu: 'પ્રસુતિ' },
  surgery: { en: 'Surgery', gu: 'ઓપરેશન' },
  fertility: { en: 'Fertility & Planning', gu: 'વંધ્યત્વ અને નિયોજન' },
  oncology: { en: 'Cancer Care', gu: 'કેન્સર તપાસ' },
  diagnostics: { en: 'Diagnostics', gu: 'સોનોગ્રાફી' },
  clinic: { en: 'Special Clinics', gu: 'ખાસ ક્લીનીક' },
  facility: { en: 'Rooms', gu: 'રૂમ સગવડ' },
  gynecology: { en: 'Gynecology', gu: 'સ્ત્રીરોગ' },
};

const CLINICAL_PHOTO_IDS = ['labour-room', 'operation-theatre', 'baby-warmer', 'sonography'];

export function ServicesPage() {
  const { lang, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = useMemo(() => {
    const present = Array.from(new Set(services.map((s) => s.category)));
    return ['all', ...present];
  }, []);

  const filtered = useMemo(() => {
    if (selectedCategory === 'all') return services;
    return services.filter((s) => s.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <PageTransition>
      <PageHeader
        eyebrow={lang === 'en' ? servicesSectionTitle.guClean : servicesSectionTitle.en}
        title={t(servicesSectionTitle.en === 'Available Facilities' ? { en: 'Available Facilities', gu: 'ઉપલબ્ધ સુવિધાઓ' } : servicesSectionTitle)}
        subtitle={
          lang === 'en'
            ? 'All 12 specialized maternity, gynecology, surgical, diagnostic, and room facilities offered at Dahegam Women’s Hospital.'
            : 'દહેગામ વુમન્સ હોસ્પિટલમાં ઉપલબ્ધ તમામ ૧૨ પ્રસુતિ, સ્ત્રીરોગ, ઓપરેશન, નિદાન અને રૂમ સુવિધાઓ.'
        }
      />

      <section className="bg-white py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pb-12">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative rounded-full px-4.5 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${active ? 'text-white' : 'text-[#526158] hover:text-[#184A20] border border-[#E3EAE5] bg-white'
                    }`}
                >
                  {active && (
                    <motion.span
                      layoutId="service-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#184A20]"
                    />
                  )}
                  <span className="relative z-10">{t(CATEGORY_LABELS[cat] || { en: cat, gu: cat })}</span>
                </button>
              );
            })}
          </div>

          {/* Services Grid */}
          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((service) => (
                <motion.article
                  key={service.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-[#E3EAE5] bg-white p-7 transition-shadow duration-300 hover:border-[#64B1B9] hover:shadow-[0_20px_50px_-28px_rgba(24,74,32,0.22)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F2F7F4] text-[#184A20] transition-colors group-hover:bg-[#184A20] group-hover:text-white">
                      <ServiceIcon id={service.id} className="h-5 w-5" />
                    </span>
                    <span className="font-display text-lg font-medium text-[#B8C7BE] tabular-nums">
                      {String(service.order).padStart(2, '0')}
                    </span>
                  </div>

                  <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3E8E97]">
                    {t(CATEGORY_LABELS[service.category] || { en: service.category, gu: service.category })}
                  </p>

                  <h2 className="mt-2 text-lg font-semibold leading-snug text-[#142018]">
                    {t(service.title)}
                  </h2>

                  <p className="font-gu mt-2 text-sm text-[#6B7B71]">
                    {lang === 'en' ? service.title.gu : service.title.en}
                  </p>

                  {getGuideByService(service.id) && (
                    <Link
                      to={servicePath(service.id)}
                      aria-label={`${lang === 'en' ? 'Read more' : 'વધુ વાંચો'}: ${t(service.title)}`}
                      className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-[#184A20] after:absolute after:inset-0 after:content-['']"
                    >
                      <span>{lang === 'en' ? 'Read more' : 'વધુ વાંચો'}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  )}
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Clinical Spaces */}
          <div className="mt-20">
            <Reveal>
              <h2 className="font-display text-3xl font-semibold text-[#142018] sm:text-4xl">
                {lang === 'en' ? 'Inside Our Clinical Rooms' : 'અમારા સારવાર વિભાગો'}
              </h2>
              <LotusDivider align="left" className="my-5" />
            </Reveal>
            <StaggerGroup className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-6 sm:gap-y-8 lg:grid-cols-4">
              {CLINICAL_PHOTO_IDS.map((id) => (
                <StaggerItem key={id}>
                  <PhotoCard id={id} />
                </StaggerItem>
              ))}
            </StaggerGroup>

            <PndtNotice />
          </div>

          {/* Inquiry Footer Strip */}
          <Reveal className="mt-16 rounded-[2rem] border border-[#E3EAE5] bg-[#FAFBFA] p-8 text-center sm:p-10">
            <h3 className="font-display text-2xl font-semibold text-[#142018] sm:text-3xl">
              {lang === 'en'
                ? 'Need details about any procedure or room availability?'
                : 'કોઈપણ સારવાર અથવા રૂમની ઉપલબ્ધતા અંગે પૂછપરછ માટે'}
            </h3>
            <p className="mt-2 text-sm text-[#526158]">
              {lang === 'en'
                ? 'Speak directly with the hospital reception.'
                : 'હોસ્પિટલ રિસેપ્શન પર સીધો સંપર્ક કરો.'}
            </p>
            <a
              href={contact.phone.telHref}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#184A20] px-7 py-3.5 text-sm font-medium text-white shadow-sm hover:bg-[#113517] transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span className="tabular-nums">{contact.phone.display}</span>
            </a>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
