import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { contact, doctors, hospital } from '../../data.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import { asset } from '../utils/asset.js';
import { LotusDivider } from './IndianMotifs.jsx';
import { NAV_LINKS } from './Navbar.jsx';

export function Footer() {
  const { lang, t } = useLanguage();
  const satelliteMapSrc = `${contact.maps.embed}&t=k&z=16&hl=${lang}`;

  return (
    <footer className="no-print relative overflow-hidden border-t border-[#E3EAE5] bg-[#FAFBFA]">
      <div className="pointer-events-none absolute inset-0 bg-jaali opacity-60" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 pt-9 pb-7 sm:px-6 lg:px-8 lg:pt-14 lg:pb-10">
        <div className="grid gap-7 lg:grid-cols-12 lg:gap-10">
          {/* Brand (compact on mobile) */}
          <div className="flex items-center gap-4 lg:col-span-3 lg:block">
            <Link to="/" className="inline-block shrink-0">
              <img
                src={asset('images/logo-stacked.png')}
                alt={hospital.name.en}
                className="h-16 w-auto object-contain lg:h-24"
              />
            </Link>
            <div className="lg:mt-3">
              <p className="text-sm font-semibold text-[#184A20] lg:hidden">
                {t(hospital.name)}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#526158] line-clamp-2 lg:line-clamp-none lg:text-sm">
                {t(hospital.summary)}
              </p>
            </div>
          </div>

          {/* Explore + Specialists side-by-side in ONE compact row on mobile */}
          <div className="grid grid-cols-2 gap-5 lg:col-span-5 lg:grid-cols-5 lg:gap-8">
            <div className="lg:col-span-2">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#184A20]">
                {lang === 'en' ? 'Explore' : 'વિભાગો'}
              </h3>
              <ul className="mt-3 space-y-2 lg:mt-4 lg:space-y-2.5">
                {NAV_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-xs text-[#526158] transition-colors hover:text-[#184A20] sm:text-sm"
                    >
                      {t(item.label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#184A20]">
                {lang === 'en' ? 'Our Specialists' : 'અમારા ડૉક્ટર્સ'}
              </h3>
              <ul className="mt-3 space-y-2.5 lg:mt-4 lg:space-y-3.5">
                {doctors.map((doc) => (
                  <li key={doc.id}>
                    <Link to={`/doctors/${doc.id}`} className="group block">
                      <p className="text-xs font-semibold text-[#142018] transition-colors group-hover:text-[#184A20] sm:text-sm">
                        {t(doc.name)}
                      </p>
                      <p className="text-[11px] text-[#526158] lg:text-xs">
                        {doc.qualification
                          ? `${t(doc.qualification)} · ${t(doc.specialty)}`
                          : t(doc.specialty)}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Visit & Call + Compact Square Satellite Map (side-by-side on mobile!) */}
          <div className="lg:col-span-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#184A20]">
              {lang === 'en' ? 'Visit & Call' : 'સરનામું અને ફોન'}
            </h3>

            <div className="mt-3 flex items-start justify-between gap-3.5 lg:mt-4">
              <div className="min-w-0 flex-1 space-y-2 text-xs text-[#526158]">
                <a
                  href={contact.phone.telHref}
                  className="font-num flex items-center gap-2 text-sm font-semibold text-[#184A20] hover:underline"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EBF2EC] text-[#184A20]">
                    <Phone className="h-3 w-3" />
                  </span>
                  {contact.phone.display}
                </a>

                <div className="flex items-start gap-2">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EFF7F8] text-[#3E8E97]">
                    <MapPin className="h-3 w-3" />
                  </span>
                  <p className="leading-snug">
                    {lang === 'en' ? contact.address.en.full : contact.address.gu.full}
                  </p>
                </div>

                <a
                  href={contact.maps.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 pt-0.5 text-xs font-semibold text-[#3E8E97] transition-colors hover:text-[#184A20]"
                >
                  <span>{lang === 'en' ? 'Get Directions' : 'રસ્તો જુઓ'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* Small Square Satellite Map Box */}
              <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl border border-[#DCE6DF] bg-[#EAF2EC] shadow-xs sm:h-32 sm:w-32">
                <iframe
                  src={satelliteMapSrc}
                  title={
                    lang === 'en'
                      ? 'Satellite map of Dahegam Women’s Hospital'
                      : 'હોસ્પિટલનો સેટેલાઇટ નકશો'
                  }
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  tabIndex={-1}
                  className="pointer-events-none h-full w-full border-0"
                />
                <a
                  href={contact.maps.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={
                    lang === 'en'
                      ? 'Open Dahegam Women’s Hospital directions in Google Maps'
                      : 'ગૂગલ મેપ્સમાં રસ્તો જુઓ'
                  }
                  className="group absolute inset-0 flex items-end justify-center p-1.5 transition-colors hover:bg-[#142018]/10"
                >
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-semibold text-[#184A20] shadow-sm transition-transform group-hover:scale-105">
                    <MapPin className="h-2.5 w-2.5 text-[#3E8E97]" />
                    <span>{lang === 'en' ? 'Directions' : 'મેપ'}</span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <LotusDivider className="my-5 lg:my-8" />

        <div className="flex flex-col items-center justify-between gap-2 text-center text-[11px] text-[#6B7A71] sm:flex-row sm:text-left sm:text-xs">
          <p className="font-num">
            © {new Date().getFullYear()} {hospital.name.en} ({hospital.name.gu}).{' '}
            {lang === 'en' ? 'All rights reserved.' : 'સર્વાધિકાર સુરક્ષિત.'}
          </p>
          <div className="flex items-center gap-4">
            <Link to="/privacy" className="transition-colors hover:text-[#184A20]">
              {lang === 'en' ? 'Privacy Policy' : 'પ્રાઇવસી પોલિસી'}
            </Link>
            <Link to="/terms" className="transition-colors hover:text-[#184A20]">
              {lang === 'en' ? 'Terms of Use' : 'ઉપયોગની શરતો'}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
