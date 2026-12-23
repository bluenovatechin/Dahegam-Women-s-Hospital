import { MessageCircle, Phone } from 'lucide-react';
import { contact } from '../../data.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import { greeting, whatsappUrl } from '../utils/whatsapp.js';

/** Call and WhatsApp, always within reach on phones and tablets. Hidden while typing (index.css). */
export function MobileContactBar() {
  const { lang, t } = useLanguage();
  return (
    <div className="mobile-contact-bar no-print fixed inset-x-0 bottom-0 z-40 border-t border-[#E3EAE5] bg-white px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] lg:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
        <a
          href={contact.phone.telHref}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#184A20] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#113517]"
        >
          <Phone className="h-4 w-4" />
          <span>{lang === 'en' ? 'Call' : 'કૉલ કરો'}</span>
        </a>
        <a
          href={whatsappUrl(t(greeting))}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#184A20] bg-white px-4 py-3 text-sm font-semibold text-[#184A20] transition-colors hover:bg-[#F5F9F6]"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
