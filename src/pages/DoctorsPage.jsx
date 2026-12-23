import { ArrowRight, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { contact, doctors, services } from '../../data.js';
import { DoctorCard } from '../components/DoctorCard.jsx';
import { LotusDivider } from '../components/IndianMotifs.jsx';
import { PageHeader } from '../components/PageHeader.jsx';
import { PageTransition, Reveal, StaggerGroup, StaggerItem } from '../components/Reveal.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

export function DoctorsPage() {
  const { lang, t } = useLanguage();

  return (
    <PageTransition>
      <PageHeader
        eyebrow={lang === 'en' ? 'Medical Team' : 'તબીબી નિષ્ણાતો'}
        title={lang === 'en' ? 'Our Gynecologists' : 'અમારા ગાયનેકોલોજીસ્ટ'}
        subtitle={
          lang === 'en'
            ? 'Dedicated specialist gynecologists serving families in Dahegam, Gandhinagar.'
            : 'દહેગામ, ગાંધીનગરમાં મહિલા આરોગ્ય અને પ્રસુતિ સેવા આપતા નિષ્ણાત ડૉક્ટર્સ.'
        }
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerGroup className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {doctors.map((doctor) => (
              <StaggerItem key={doctor.id}>
                <DoctorCard doctor={doctor} detailed />
              </StaggerItem>
            ))}
          </StaggerGroup>

          <Reveal className="mt-16 rounded-[2rem] border border-[#E3EAE5] bg-[#FAFBFA] p-8 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#3E8E97]">
                  {lang === 'en' ? 'Scope of Care' : 'સારવારના વિભાગો'}
                </p>
                <h2 className="font-display mt-2 text-2xl font-semibold text-[#142018] sm:text-3xl">
                  {lang === 'en'
                    ? 'Areas Covered Across Our 12 Facilities'
                    : 'અમારી ૧૨ સુવિધાઓ હેઠળ આવરી લેવાતી સારવાર'}
                </h2>
                <LotusDivider align="left" className="my-4" />
                <div className="mt-4 flex flex-wrap gap-2">
                  {services.slice(0, 8).map((s) => (
                    <span
                      key={s.id}
                      className="rounded-full border border-[#DCE6DF] bg-white px-3.5 py-1.5 text-xs font-medium text-[#314037]"
                    >
                      {t(s.title)}
                    </span>
                  ))}
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-1 rounded-full bg-[#EBF2EC] px-3.5 py-1.5 text-xs font-semibold text-[#184A20] hover:bg-[#184A20] hover:text-white transition-colors"
                  >
                    <span>+{services.length - 8} {lang === 'en' ? 'more' : 'વધુ'}</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col items-start lg:items-end">
                <p className="text-xs text-[#67766C] mb-3">
                  {lang === 'en'
                    ? 'For consultation timings, please call:'
                    : 'સમય અને એપોઇન્ટમેન્ટ માટે કૉલ કરો:'}
                </p>
                <a
                  href={contact.phone.telHref}
                  className="inline-flex items-center gap-2 rounded-full bg-[#184A20] px-6 py-3.5 text-sm font-medium text-white shadow-sm hover:bg-[#113517] transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span className="tabular-nums">{contact.phone.display}</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
