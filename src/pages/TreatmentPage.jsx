import { ArrowLeft, CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { contact } from '../../data.js';
import { LotusDivider } from '../components/IndianMotifs.jsx';
import { PageHeader } from '../components/PageHeader.jsx';
import { PhotoCard } from '../components/PhotoCard.jsx';
import { PndtNotice } from '../components/PndtNotice.jsx';
import { PageTransition, Reveal } from '../components/Reveal.jsx';
import { treatmentGuides } from '../content/treatmentGuides.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import { whatsappUrl } from '../utils/whatsapp.js';
import { NotFoundPage } from './NotFoundPage.jsx';

export function TreatmentPage() {
  const { slug } = useParams();
  const { lang, t } = useLanguage();
  const guide = treatmentGuides.find((g) => g.slug === slug);
  if (!guide) return <NotFoundPage />;

  const others = treatmentGuides.filter((g) => g !== guide);
  const message =
    lang === 'en'
      ? `Hello, I would like to ask about ${guide.title.en}.`
      : `નમસ્તે, મારે ${guide.title.gu} વિશે પૂછવું છે.`;

  return (
    <PageTransition>
      <PageHeader title={t(guide.title)} subtitle={t(guide.intro)} />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/services"
            className="group inline-flex items-center gap-2 text-sm font-medium text-[#184A20] transition-colors hover:text-[#3E8E97]"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            <span>{lang === 'en' ? 'All Facilities' : 'તમામ સુવિધાઓ'}</span>
          </Link>

          <div className="mt-8 grid gap-12 lg:grid-cols-12">
            <div className="space-y-12 lg:col-span-7">
              {guide.blocks.map((block) => (
                <Reveal key={block.title.en}>
                  <h2 className="font-display text-3xl font-semibold text-[#142018]">
                    {t(block.title)}
                  </h2>
                  <LotusDivider align="left" className="my-4" />
                  {block.text && (
                    <p className="text-base leading-relaxed text-[#526158]">{t(block.text)}</p>
                  )}
                  {block.compare && (
                    <div className="grid gap-6 sm:grid-cols-2">
                      {block.compare.map((side) => (
                        <div key={side.title.en} className="border-t-2 border-[#64B1B9] pt-4">
                          <h3 className="text-base font-semibold text-[#184A20]">{t(side.title)}</h3>
                          <p className="mt-2 text-base leading-relaxed text-[#526158]">
                            {t(side.text)}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                  {block.items && (
                    <ul className="space-y-3">
                      {block.items.map((item) => (
                        <li
                          key={item.en}
                          className="flex items-start gap-3 text-base leading-relaxed text-[#314037]"
                        >
                          <CheckCircle2 className="mt-1 h-4.5 w-4.5 shrink-0 text-[#184A20]" />
                          <span>{t(item)}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </Reveal>
              ))}
            </div>

            <aside className="space-y-8 lg:col-span-5">
              {guide.photos.map((id) => (
                <div key={id}>
                  <PhotoCard id={id} />
                </div>
              ))}
              <div className="rounded-[2rem] bg-[#184A20] p-7 text-white">
                <p className="font-display text-2xl font-semibold">
                  {lang === 'en' ? 'Ask Our Reception' : 'રિસેપ્શન પર પૂછો'}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/85">
                  {t(contact.hours.emergency)}
                </p>
                <div className="mt-6 space-y-3">
                  <a
                    href={contact.phone.telHref}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#184A20]"
                  >
                    <Phone className="h-4 w-4" />
                    <span className="tabular-nums">{contact.phone.display}</span>
                  </a>
                  <a
                    href={whatsappUrl(message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-white/40 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>

          {guide.showPndtNotice && <PndtNotice />}

          <p className="mt-12 text-sm leading-relaxed text-[#67766C]">
            {lang === 'en'
              ? 'This page gives general information. Your doctor will advise what is right for you after an examination.'
              : 'આ પેજ પર સામાન્ય માહિતી છે. તપાસ પછી આપના માટે શું યોગ્ય છે તે ડૉક્ટર જણાવશે.'}
          </p>

          <nav
            aria-label={lang === 'en' ? 'Other treatments' : 'અન્ય સારવાર'}
            className="mt-10 flex flex-wrap gap-2.5 border-t border-[#E3EAE5] pt-8"
          >
            {others.map((g) => (
              <Link
                key={g.slug}
                to={`/services/${g.slug}`}
                className="rounded-full border border-[#D4E0D8] bg-white px-5 py-2.5 text-sm font-medium text-[#184A20] transition-colors hover:border-[#184A20] hover:bg-[#F5F9F6]"
              >
                {t(g.title)}
              </Link>
            ))}
          </nav>
        </div>
      </section>
    </PageTransition>
  );
}
