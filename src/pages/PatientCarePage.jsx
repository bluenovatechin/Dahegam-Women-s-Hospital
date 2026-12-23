import { motion } from 'framer-motion';
import { Clock, Printer } from 'lucide-react';
import { useState } from 'react';
import { pregnancyDietChart } from '../../data.js';
// import { DueDateCalculator } from '../components/DueDateCalculator.jsx';
// import { LotusDivider } from '../components/IndianMotifs.jsx';
import { PageHeader } from '../components/PageHeader.jsx';
// import { PcosInteractiveDiagram } from '../components/PcosInteractiveDiagram.jsx';
import { PageTransition /*, Reveal */ } from '../components/Reveal.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

export function PatientCarePage() {
  const { lang, t } = useLanguage();
  const [activeMealId, setActiveMealId] = useState('all');

  const mealsToShow =
    activeMealId === 'all'
      ? pregnancyDietChart.meals
      : pregnancyDietChart.meals.filter((m) => m.id === activeMealId);

  return (
    <PageTransition>
      <PageHeader
        eyebrow={lang === 'en' ? 'Patient Guidance' : 'દર્દી માર્ગદર્શન'}
        title={t(pregnancyDietChart.title)}
        subtitle={
          lang === 'en'
            ? 'The hospital’s daily pregnancy diet chart, from early morning to bedtime.'
            : 'હોસ્પિટલનો દૈનિક ગર્ભાવસ્થા આહાર ચાર્ટ, સવારથી રાત સુધી.'
        }
      />

      {/* DIET CHART SECTION */}
      <section className="bg-white py-16 sm:py-22">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end no-print">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#3E8E97]">
                {lang === 'en' ? '7-Slot Daily Schedule' : 'દૈનિક આહાર સમયપત્રક'}
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold text-[#142018] sm:text-4xl">
                {lang === 'en' ? 'Antenatal Diet Chart' : 'ગર્ભાવસ્થા આહાર ચાર્ટ'}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-full border border-[#D4E0D8] bg-white px-5 py-2.5 text-sm font-medium text-[#184A20] transition-colors hover:border-[#184A20] hover:bg-[#F5F9F6] cursor-pointer"
            >
              <Printer className="h-4 w-4" />
              <span>{lang === 'en' ? 'Print Diet Chart' : 'આહાર ચાર્ટ પ્રિન્ટ કરો'}</span>
            </button>
          </div>

          {/* Meal Filter Tabs */}
          <div className="no-print mt-8 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveMealId('all')}
              className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${activeMealId === 'all'
                ? 'bg-[#184A20] text-white'
                : 'border border-[#E3EAE5] bg-[#FAFBFA] text-[#526158] hover:text-[#184A20]'
                }`}
            >
              {lang === 'en' ? 'All Day (7 Slots)' : 'આખા દિવસનો ચાર્ટ'}
            </button>
            {pregnancyDietChart.meals.map((meal) => {
              const active = activeMealId === meal.id;
              return (
                <button
                  key={meal.id}
                  type="button"
                  onClick={() => setActiveMealId(meal.id)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${active
                    ? 'bg-[#184A20] text-white'
                    : 'border border-[#E3EAE5] bg-white text-[#526158] hover:border-[#64B1B9] hover:text-[#184A20]'
                    }`}
                >
                  {t(meal.mealTime)}
                </button>
              );
            })}
          </div>

          {/* Responsive Diet Schedule Cards */}
          <div className="mt-8 space-y-4">
            {mealsToShow.map((meal) => (
              <motion.div
                key={meal.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32 }}
                className="print-only-card overflow-hidden rounded-[1.75rem] border border-[#E3EAE5] bg-white shadow-[0_12px_36px_-26px_rgba(24,74,32,0.16)]"
              >
                <div className="grid md:grid-cols-12">
                  {/* Meal Time Header */}
                  <div className="flex items-center gap-3 border-b border-[#ECF1EE] bg-[#F5F9F6] px-6 py-4 md:col-span-3 md:flex-col md:items-start md:justify-center md:border-b-0 md:border-r">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#184A20] shadow-xs">
                      <Clock className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3E8E97]">
                        {String(meal.order).padStart(2, '0')}
                      </p>
                      <h3 className="text-base font-semibold text-[#184A20]">
                        {t(meal.mealTime)}
                      </h3>
                      <p className="font-gu text-xs text-[#6B7B71]">
                        {lang === 'en' ? meal.mealTime.gu : meal.mealTime.en}
                      </p>
                    </div>
                  </div>

                  {/* Food Rows */}
                  <div className="divide-y divide-[#F0F4F1] px-6 py-2 md:col-span-9">
                    {meal.items.map((item, idx) =>
                      item.isSeparator ? (
                        <div key={idx} className="py-2 text-center">
                          <span className="rounded-full bg-[#EFF7F8] px-3 py-0.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1A6481]">
                            {lang === 'en' ? item.en : item.gu}
                          </span>
                        </div>
                      ) : (
                        <div
                          key={idx}
                          className="flex flex-col justify-between gap-2 py-3.5 sm:flex-row sm:items-center"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[#142018]">
                              {lang === 'en' ? item.en : item.gu}
                            </p>
                            <p className="font-gu mt-0.5 text-xs text-[#6E7E74]">
                              {lang === 'en' ? item.gu : item.en}
                            </p>
                          </div>

                          {item.quantity && (
                            <span className="inline-flex w-fit shrink-0 items-center rounded-full border border-[#DCE8E0] bg-[#FAFCFA] px-3.5 py-1 text-xs font-semibold text-[#184A20]">
                              {lang === 'en' ? item.quantity.en : item.quantity.gu}
                            </span>
                          )}
                        </div>
                      )
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <p className="mt-6 text-xs text-[#78887E]">
            {lang === 'en'
              ? 'Note: This general antenatal diet chart is transcribed verbatim from the Dahegam Women’s Hospital patient handbook. Always follow your gynecologist’s personalized advice.'
              : 'નોંધ: આ સામાન્ય ગર્ભાવસ્થા આહાર ચાર્ટ દહેગામ વુમન્સ હોસ્પિટલની દર્દી માર્ગદર્શિકામાંથી લેવામાં આવ્યો છે. હંમેશા આપના ડૉક્ટરની સલાહ મુજબ આહાર લેવો.'}
          </p>
        </div>
      </section>

      {/* HIDDEN FOR NOW: due date calculator and PCOS guide. To show them again, uncomment this
          block and its imports, and mention them in the page text (HomePage, seo.js, legal.js).
      <section className="no-print border-t border-[#E3EAE5] bg-[#FAFBFA] py-16 sm:py-20">
        <Reveal className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <DueDateCalculator />
        </Reveal>
      </section>

      <section className="no-print border-t border-[#E3EAE5] bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#3E8E97]">
              {lang === 'en' ? 'Educational Anatomy Guide' : 'શૈક્ષણિક ચિત્ર માર્ગદર્શિકા'}
            </p>
            <h2 className="font-display mt-3 text-3xl font-semibold text-[#142018] sm:text-5xl">
              {lang === 'en'
                ? 'Healthy Ovary vs. Polycystic Ovary'
                : 'સ્વસ્થ અંડાશય વિરુદ્ધ પોલીસિસ્ટિક અંડાશય (PCOS)'}
            </h2>
            <LotusDivider className="my-5" />
            <p className="text-sm text-[#526158] sm:text-base">
              {lang === 'en'
                ? 'Explore all 8 anatomical labels from the hospital’s patient education sheet.'
                : 'હોસ્પિટલના માર્ગદર્શન પત્રકમાં દર્શાવેલ તમામ ૮ ભાગોની માહિતી.'}
            </p>
          </Reveal>

          <PcosInteractiveDiagram />
        </div>
      </section> */}
    </PageTransition>
  );
}
