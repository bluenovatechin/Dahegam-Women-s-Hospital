import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { contact, doctors, hospital } from '../../data.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import { asset } from '../utils/asset.js';
import { LotusDivider } from './IndianMotifs.jsx';
import { NAV_LINKS } from './Navbar.jsx';

export function Footer() {
  const { lang, t } = useLanguage();
  return (
    <footer className="no-print relative overflow-hidden border-t border-[#E3EAE5] bg-[#FAFBFA]">
      <div className="pointer-events-none absolute inset-0 bg-jaali opacity-60" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-28 sm:px-6 lg:pb-10 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block">
              <img
                src={asset('images/logo-stacked.png')}
                alt={hospital.name.en}
                className="h-28 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#526158]">
              {t(hospital.summary)}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#184A20]">
              {lang === 'en' ? 'Explore' : 'વિભાગો'}
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-[#526158] transition-colors hover:text-[#184A20]"
                  >
                    {t(item.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Specialists */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#184A20]">
              {lang === 'en' ? 'Our Specialists' : 'અમારા નિષ્ણાત ડૉક્ટર્સ'}
            </h3>
            <ul className="mt-5 space-y-4">
              {doctors.map((doc) => (
                <li key={doc.id}>
                  <Link to={`/doctors/${doc.id}`} className="group block">
                    <p className="text-sm font-semibold text-[#142018] transition-colors group-hover:text-[#184A20]">
                      {t(doc.name)}
                    </p>
                    <p className="mt-0.5 text-xs text-[#526158]">
                      {doc.qualification
                        ? `${t(doc.qualification)} · ${t(doc.specialty)}`
                        : t(doc.specialty)}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#184A20]">
              {lang === 'en' ? 'Visit & Call' : 'સરનામું અને ફોન'}
            </h3>
            <div className="mt-5 space-y-4 text-sm text-[#526158]">
              <a
                href={contact.phone.telHref}
                className="flex items-center gap-2.5 font-semibold text-[#184A20] tabular-nums hover:underline"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EBF2EC] text-[#184A20]">
                  <Phone className="h-3.5 w-3.5" />
                </span>
                {contact.phone.display}
              </a>
              <p>{t(contact.hours.emergency)}</p>

              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EFF7F8] text-[#3E8E97]">
                  <MapPin className="h-3.5 w-3.5" />
                </span>
                <p className="leading-relaxed">
                  {lang === 'en' ? contact.address.en.full : contact.address.gu.full}
                </p>
              </div>

              <a
                href={contact.maps.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3E8E97] transition-colors hover:text-[#184A20]"
              >
                <span>{lang === 'en' ? 'Open in Google Maps' : 'ગૂગલ મેપ્સમાં જુઓ'}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <LotusDivider className="my-10" />

        <div className="flex flex-col items-center justify-between gap-3 text-center text-xs text-[#6B7A71] sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} {hospital.name.en} ({hospital.name.gu}).{' '}
            {lang === 'en' ? 'All rights reserved.' : 'સર્વાધિકાર સુરક્ષિત.'}
          </p>
          <p className="flex gap-5">
            <Link to="/privacy" className="py-1 transition-colors hover:text-[#184A20]">
              {lang === 'en' ? 'Privacy Policy' : 'પ્રાઇવસી પોલિસી'}
            </Link>
            <Link to="/terms" className="py-1 transition-colors hover:text-[#184A20]">
              {lang === 'en' ? 'Terms of Use' : 'ઉપયોગની શરતો'}
            </Link>
          </p>
          <p className="font-medium text-[#526158]">
            {contact.address.parts.city}, {contact.address.parts.district} —{' '}
            {contact.address.parts.pinCode}
          </p>
        </div>
      </div>
    </footer>
  );
}
