import { ArrowRight, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { contact } from '../../data.js';
import { PageHeader } from '../components/PageHeader.jsx';
import { PageTransition } from '../components/Reveal.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

export function NotFoundPage() {
  const { lang } = useLanguage();
  return (
    <PageTransition>
      <PageHeader
        title={lang === 'en' ? 'Page Not Found' : 'પેજ મળ્યું નથી'}
        subtitle={
          lang === 'en'
            ? 'The address may be old or mistyped. You can go to the home page or call the hospital.'
            : 'સરનામું જૂનું કે ખોટું હોઈ શકે છે. હોમ પેજ પર જાઓ અથવા હોસ્પિટલમાં ફોન કરો.'
        }
      />
      <section className="flex flex-wrap justify-center gap-3.5 bg-white px-4 py-16">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full bg-[#184A20] px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#113517]"
        >
          <span>{lang === 'en' ? 'Go to Home Page' : 'હોમ પેજ પર જાઓ'}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
        <a
          href={contact.phone.telHref}
          className="inline-flex items-center gap-2 rounded-full border border-[#D4E0D8] bg-white px-7 py-3.5 text-sm font-medium text-[#184A20] transition-colors hover:border-[#184A20] hover:bg-[#F5F9F6]"
        >
          <Phone className="h-4 w-4" />
          <span className="tabular-nums">{contact.phone.display}</span>
        </a>
      </section>
    </PageTransition>
  );
}
