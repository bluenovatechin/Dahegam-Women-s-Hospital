import { AnimatePresence, motion } from 'framer-motion';
import { Globe, Menu, Phone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { contact, hospital } from '../../data.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import { asset } from '../utils/asset.js';

export const NAV_LINKS = [
  { to: '/', label: { en: 'Home', gu: 'હોમ' } },
  { to: '/about', label: { en: 'About', gu: 'પરિચય' } },
  { to: '/doctors', label: { en: 'Doctors', gu: 'ડૉક્ટર્સ' } },
  { to: '/services', label: { en: 'Services', gu: 'સુવિધાઓ' } },
  { to: '/patient-care', label: { en: 'Patient Care', gu: 'દર્દી માર્ગદર્શન' } },
  { to: '/contact', label: { en: 'Contact', gu: 'સંપર્ક' } },
];

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`no-print fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/90 backdrop-blur-md border-b border-[#E3EAE5] shadow-[0_6px_30px_-18px_rgba(24,74,32,0.18)]'
            : 'bg-white/75 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            to="/"
            className="group flex items-center gap-3 shrink-0 focus:outline-none"
            aria-label={hospital.name.en}
          >
            <img
              src={asset('images/logo-horizontal.png')}
              alt={hospital.name.en}
              className="h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02] sm:h-12"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.to);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={`relative px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#184A20]'
                      : 'text-[#526158] hover:text-[#184A20]'
                  }`}
                >
                  {t(item.label)}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute left-3.5 right-3.5 bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#184A20] via-[#64B1B9] to-[#409FCB]"
                    />
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 lg:flex">
            {/* EN / GU Switcher */}
            <div
              className="flex items-center rounded-full border border-[#DCE6DF] bg-[#F6FAF7] p-0.5"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition-all cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#184A20] text-white shadow-sm'
                    : 'text-[#526158] hover:text-[#184A20]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('gu')}
                className={`font-gu rounded-full px-3 py-1 text-xs font-semibold transition-all cursor-pointer ${
                  lang === 'gu'
                    ? 'bg-[#184A20] text-white shadow-sm'
                    : 'text-[#526158] hover:text-[#184A20]'
                }`}
              >
                ગુજ
              </button>
            </div>

            <a
              href={contact.phone.telHref}
              className="group inline-flex items-center gap-2 rounded-full bg-[#184A20] px-4.5 py-2.5 text-sm font-medium text-white shadow-[0_8px_20px_-8px_rgba(24,74,32,0.45)] transition-all hover:bg-[#113517] hover:-translate-y-0.5"
            >
              <Phone className="h-3.5 w-3.5 transition-transform group-hover:rotate-12" />
              <span className="tabular-nums tracking-wide">{contact.phone.display}</span>
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'gu' : 'en')}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6DF] bg-[#F6FAF7] px-3 py-1.5 text-xs font-semibold text-[#184A20] cursor-pointer"
              aria-label="Toggle language"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>{lang === 'en' ? 'ગુજ' : 'EN'}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE6DF] text-[#184A20] hover:bg-[#F4F8F5] cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[60] bg-[#142018]/25 backdrop-blur-xs lg:hidden"
            />
            <motion.aside
              key="mobile-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed top-0 right-0 bottom-0 z-[61] flex w-[84%] max-w-sm flex-col bg-white shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-[#E3EAE5] px-6 py-5">
                <img
                  src={asset('images/logo-horizontal.png')}
                  alt={hospital.name.en}
                  className="h-9 w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE6DF] text-[#184A20] cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-6 bg-jaali">
                <nav className="flex flex-col gap-1.5" aria-label="Mobile">
                  {NAV_LINKS.map((item, idx) => {
                    const isActive =
                      item.to === '/'
                        ? location.pathname === '/'
                        : location.pathname.startsWith(item.to);
                    return (
                      <motion.div
                        key={item.to}
                        initial={{ opacity: 0, x: 18 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.04 * idx }}
                      >
                        <NavLink
                          to={item.to}
                          className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-medium transition-colors ${
                            isActive
                              ? 'bg-[#EBF2EC] text-[#184A20]'
                              : 'text-[#314037] hover:bg-[#F6FAF7]'
                          }`}
                        >
                          <span>{t(item.label)}</span>
                          {isActive && (
                            <span className="h-1.5 w-1.5 rounded-full bg-[#184A20]" />
                          )}
                        </NavLink>
                      </motion.div>
                    );
                  })}
                </nav>

                <div className="mt-8 rounded-3xl border border-[#E3EAE5] bg-white p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#64B1B9]">
                    {lang === 'en' ? 'Direct Phone' : 'સીધો સંપર્ક'}
                  </p>
                  <a
                    href={contact.phone.telHref}
                    className="mt-2 inline-flex items-center gap-2 text-lg font-semibold text-[#184A20] tabular-nums"
                  >
                    <Phone className="h-4 w-4 text-[#409FCB]" />
                    {contact.phone.display}
                  </a>
                  <p className="mt-3 text-xs leading-relaxed text-[#526158]">
                    {lang === 'en' ? contact.address.en.full : contact.address.gu.full}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#E3EAE5] p-6">
                <a
                  href={contact.phone.telHref}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#184A20] px-5 py-3.5 text-sm font-medium text-white shadow-sm"
                >
                  <Phone className="h-4 w-4" />
                  <span>{lang === 'en' ? 'Call Hospital Now' : 'હોસ્પિટલમાં કૉલ કરો'}</span>
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
