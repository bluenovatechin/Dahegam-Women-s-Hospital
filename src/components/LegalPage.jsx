import { useLanguage } from '../context/LanguageContext.jsx';
import { PageHeader } from './PageHeader.jsx';
import { PageTransition } from './Reveal.jsx';

export function LegalPage({ content }) {
  const { lang, t } = useLanguage();
  return (
    <PageTransition>
      <PageHeader title={t(content.title)} subtitle={t(content.subtitle)} />
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl space-y-10 px-4 sm:px-6 lg:px-8">
          {content.sections.map((section) => (
            <div key={section.title.en}>
              <h2 className="font-display text-2xl font-semibold text-[#142018] sm:text-3xl">
                {t(section.title)}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#526158]">{t(section.text)}</p>
            </div>
          ))}
          <p className="border-t border-[#E3EAE5] pt-6 text-sm text-[#67766C]">
            {lang === 'en' ? 'Last updated: 23 December 2026' : 'છેલ્લે સુધારેલ: ૨૩ ડિસેમ્બર ૨૦૨૬'}
          </p>
        </div>
      </section>
    </PageTransition>
  );
}
