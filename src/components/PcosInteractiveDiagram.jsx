import { AnimatePresence, motion } from 'framer-motion';
import { Info } from 'lucide-react';
import { useState } from 'react';
import { educationalDiagrams } from '../../data.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import { asset } from '../utils/asset.js';

/**
 * Interactive anatomical guide pinned cleanly onto the custom-illustrated
 * white-background vector art (/images/pcos-diagram.jpg).
 * Uses the exact 8 labels extracted from IMG-20261216-WA0017.jpg.
 */
const PIN_POINTS = [
  {
    id: 'fallopian-tube',
    label: 'Fallopian tube',
    labelGu: 'ફેલોપિયન ટ્યુબ (ગર્ભાશયની નળી)',
    x: 34,
    y: 24,
    note: {
      en: 'Connects each ovary to the uterus and carries the developing egg.',
      gu: 'અંડાશયને ગર્ભાશય સાથે જોડતી નળી.',
    },
  },
  {
    id: 'uterus',
    label: 'Uterus',
    labelGu: 'ગર્ભાશય',
    x: 50,
    y: 30,
    note: {
      en: 'The muscular organ where a fertilized egg implants and grows during pregnancy.',
      gu: 'ગર્ભાવસ્થા દરમિયાન બાળકનો વિકાસ જ્યાં થાય છે તે અંગ.',
    },
  },
  {
    id: 'healthy-ovary',
    label: 'Healthy Ovary',
    labelGu: 'સ્વસ્થ અંડાશય',
    x: 33.5,
    y: 37,
    note: {
      en: 'Shown in the left zoom inset: matures and releases eggs regularly.',
      gu: 'ડાબી બાજુના ચિત્રમાં: નિયમિત રીતે અંડકોશનો વિકાસ.',
    },
  },
  {
    id: 'polycystic-ovary',
    label: 'Polycystic Ovary',
    labelGu: 'પોલીસિસ્ટિક અંડાશય (PCOS)',
    x: 66.5,
    y: 37,
    note: {
      en: 'Shown in the right zoom inset: contains multiple small fluid-filled sacs (cysts).',
      gu: 'જમણી બાજુના ચિત્રમાં: નાના પ્રવાહી ભરેલા સિસ્ટ્સ.',
    },
  },
  {
    id: 'cervix',
    label: 'Cervix',
    labelGu: 'ગર્ભાશયનું મુખ (સર્વિક્સ)',
    x: 50,
    y: 53.5,
    note: {
      en: 'The lower, narrow passage connecting the uterus to the vagina.',
      gu: 'ગર્ભાશય અને યોનિમાર્ગને જોડતો નીચેનો ભાગ.',
    },
  },
  {
    id: 'vagina',
    label: 'Vagina',
    labelGu: 'યોનિમાર્ગ',
    x: 50,
    y: 72,
    note: {
      en: 'The muscular canal extending from the cervix outward.',
      gu: 'ગર્ભાશયના મુખથી બહાર તરફનો માર્ગ.',
    },
  },
  {
    id: 'developing-egg',
    label: 'Developing egg',
    labelGu: 'વિકસતો અંડકોશ',
    x: 20.5,
    y: 62,
    note: {
      en: 'Inside the healthy ovary inset: a maturing follicle preparing to release an egg.',
      gu: 'સ્વસ્થ અંડાશયમાં વિકાસ પામતો અંડકોશ.',
    },
  },
  {
    id: 'cysts',
    label: 'Cysts (fluid-filled sacs)',
    labelGu: 'સિસ્ટ્સ (પ્રવાહી ભરેલી કોથળીઓ)',
    x: 80.5,
    y: 63,
    note: {
      en: 'Inside the polycystic ovary inset: multiple small sacs that can accompany irregular ovulation.',
      gu: 'પોલીસિસ્ટિક અંડાશયમાં જોવા મળતી નાની પ્રવાહી ભરેલી કોથળીઓ.',
    },
  },
];

export function PcosInteractiveDiagram() {
  const { lang } = useLanguage();
  const [activeId, setActiveId] = useState('polycystic-ovary');
  const diagram = educationalDiagrams[0];
  const activePin = PIN_POINTS.find((p) => p.id === activeId) || PIN_POINTS[0];

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
      {/* Interactive Visual */}
      <div className="lg:col-span-7">
        <div className="relative overflow-hidden rounded-[2rem] border border-[#E3EAE5] bg-white p-3 shadow-[0_18px_50px_-30px_rgba(24,74,32,0.18)] sm:p-5">
          <div className="relative aspect-[4/3] w-full">
            <img
              src={asset('images/pcos-diagram.jpg')}
              alt={diagram.title}
              className="h-full w-full object-contain"
              loading="lazy"
            />
            {PIN_POINTS.map((pin, index) => {
              const isActive = pin.id === activeId;
              return (
                <button
                  key={pin.id}
                  type="button"
                  onClick={() => setActiveId(pin.id)}
                  onMouseEnter={() => setActiveId(pin.id)}
                  style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                  aria-label={pin.label}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full border-2 text-[11px] font-bold transition-all cursor-pointer sm:h-8 sm:w-8 ${
                    isActive
                      ? 'z-20 scale-115 border-white bg-[#184A20] text-white shadow-[0_0_0_6px_rgba(100,177,185,0.28)]'
                      : 'z-10 border-white bg-[#409FCB] text-white shadow-md hover:scale-110 hover:bg-[#184A20]'
                  }`}
                >
                  {index + 1}
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-center text-xs text-[#78887E]">
            {lang === 'en'
              ? 'Tap or hover any numbered point to explore the anatomy labels.'
              : 'દરેક ભાગની માહિતી જોવા માટે નંબર પર ક્લિક કરો.'}
          </p>
        </div>
      </div>

      {/* Label Legend & Active Info Card */}
      <div className="lg:col-span-5">
        <div className="rounded-[2rem] border border-[#E3EAE5] bg-[#FAFBFA] p-6 sm:p-7">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EFF7F8] text-[#3E8E97]">
              <Info className="h-4 w-4" />
            </span>
            <AnimatePresence mode="wait">
              <motion.div
                key={activePin.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3E8E97]">
                  {lang === 'en' ? 'Selected Anatomy' : 'પસંદ કરેલ ભાગ'}
                </p>
                <h3 className="font-display mt-1 text-2xl font-semibold text-[#142018]">
                  {activePin.label}
                </h3>
                <p className="font-gu text-xs font-medium text-[#184A20]">{activePin.labelGu}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#526158]">
                  {lang === 'en' ? activePin.note.en : activePin.note.gu}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
            {PIN_POINTS.map((pin, index) => {
              const isActive = pin.id === activeId;
              return (
                <button
                  key={pin.id}
                  type="button"
                  onClick={() => setActiveId(pin.id)}
                  className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#184A20] text-white shadow-sm'
                      : 'bg-white text-[#314037] border border-[#E7EEE9] hover:border-[#64B1B9]'
                  }`}
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                      isActive ? 'bg-white/20 text-white' : 'bg-[#EFF7F8] text-[#1A6481]'
                    }`}
                  >
                    {index + 1}
                  </span>
                  <span className="font-medium truncate">
                    {lang === 'en' ? pin.label : pin.labelGu}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
