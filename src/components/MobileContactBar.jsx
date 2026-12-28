import { Phone } from 'lucide-react';
import { contact } from '../../data.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import { greeting, whatsappUrl } from '../utils/whatsapp.js';

function WhatsAppIcon({ className = 'h-6 w-6' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.6 5.95L0 24l6.33-1.66a11.86 11.86 0 0 0 5.73 1.46h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.76.98 1-3.66-.24-.38a9.84 9.84 0 0 1-1.51-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.82 9.82 0 0 1 2.9 7c0 5.45-4.44 9.89-9.89 9.89Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.65-2.04-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

/** Floating Call and WhatsApp icon buttons anchored at bottom-right on mobile/tablet. */
export function MobileContactBar() {
  const { lang, t } = useLanguage();
  return (
    <div
      className="mobile-contact-bar no-print fixed right-4 bottom-[calc(1.1rem+env(safe-area-inset-bottom))] z-40 flex flex-col items-center gap-3 lg:hidden"
      aria-label={lang === 'en' ? 'Quick contact buttons' : 'ઝડપી સંપર્ક બટન'}
    >
      <a
        href={whatsappUrl(t(greeting))}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={lang === 'en' ? 'Chat on WhatsApp' : 'WhatsApp પર સંદેશ મોકલો'}
        className="flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_24px_-6px_rgba(37,211,102,0.55)] ring-2 ring-white transition-transform active:scale-95 hover:scale-105"
      >
        <WhatsAppIcon className="h-6.5 w-6.5" />
      </a>
      <a
        href={contact.phone.telHref}
        aria-label={lang === 'en' ? `Call ${contact.phone.display}` : `${contact.phone.display} પર કૉલ કરો`}
        className="flex h-13 w-13 items-center justify-center rounded-full bg-[#184A20] text-white shadow-[0_10px_24px_-6px_rgba(24,74,32,0.55)] ring-2 ring-white transition-transform active:scale-95 hover:scale-105"
      >
        <Phone className="h-5.5 w-5.5" />
      </a>
    </div>
  );
}
