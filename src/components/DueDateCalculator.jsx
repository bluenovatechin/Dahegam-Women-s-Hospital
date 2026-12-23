import { CalendarDays } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { LotusDivider } from './IndianMotifs.jsx';

const DAY = 86_400_000;
const PREGNANCY_DAYS = 280;
const MAX_DAYS = 294; // 42 weeks

// Work in whole UTC days so time zones never shift the date.
const todayUtc = () => {
  const n = new Date();
  return Date.UTC(n.getFullYear(), n.getMonth(), n.getDate());
};
const toInput = (ms) => new Date(ms).toISOString().slice(0, 10);

export function DueDateCalculator() {
  const { lang } = useLanguage();
  const [value, setValue] = useState('');

  const today = todayUtc();
  const lmp = value ? Date.parse(`${value}T00:00:00Z`) : NaN;
  const daysPregnant = Math.round((today - lmp) / DAY);
  const hasDate = !Number.isNaN(lmp);
  const valid = hasDate && daysPregnant >= 0 && daysPregnant <= MAX_DAYS;

  const number = (n) => new Intl.NumberFormat(lang === 'en' ? 'en-IN' : 'gu-IN-u-nu-gujr').format(n);
  const dueDate =
    valid &&
    new Intl.DateTimeFormat(lang === 'en' ? 'en-IN' : 'gu-IN-u-nu-gujr', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(lmp + PREGNANCY_DAYS * DAY);
  const weeks = number(Math.floor(daysPregnant / 7));
  const days = number(daysPregnant % 7);

  return (
    <div className="grid gap-8 rounded-[2rem] border border-[#E3EAE5] bg-white p-7 sm:p-10 lg:grid-cols-2 lg:items-center">
      <div>
        <h2 className="font-display text-3xl font-semibold text-[#142018] sm:text-4xl">
          {lang === 'en' ? 'Due Date Calculator' : 'ડિલિવરી તારીખ કેલ્ક્યુલેટર'}
        </h2>
        <LotusDivider align="left" className="my-4" />
        <label
          htmlFor="lmp-date"
          className="mb-1.5 block text-sm font-semibold text-[#314037]"
        >
          {lang === 'en' ? 'First day of your last period' : 'છેલ્લા માસિકનો પહેલો દિવસ'}
        </label>
        <input
          id="lmp-date"
          type="date"
          value={value}
          min={toInput(today - MAX_DAYS * DAY)}
          max={toInput(today)}
          onChange={(e) => setValue(e.target.value)}
          aria-describedby="lmp-help"
          aria-invalid={hasDate && !valid}
          className="w-full max-w-xs rounded-2xl border border-[#DCE6DF] bg-[#FAFCFA] px-4 py-3 text-base text-[#142018] outline-none transition-colors focus:border-[#184A20] focus:bg-white"
        />
        <p id="lmp-help" className="mt-3 max-w-md text-sm leading-relaxed text-[#526158]">
          {lang === 'en'
            ? 'This estimate assumes a 28-day cycle. Your doctor may change the date after an early scan.'
            : 'આ અંદાજ ૨૮ દિવસના માસિક ચક્ર પ્રમાણે છે. શરૂઆતની સોનોગ્રાફી પછી ડૉક્ટર તારીખ બદલી શકે છે.'}
        </p>
      </div>

      <div
        aria-live="polite"
        className="flex min-h-44 flex-col justify-center rounded-[1.75rem] bg-[#F5F9F6] p-7"
      >
        {valid ? (
          <>
            <p className="text-sm font-semibold text-[#526158]">
              {lang === 'en' ? 'Estimated due date' : 'ડિલિવરીની અંદાજિત તારીખ'}
            </p>
            <p className="font-display mt-1 text-3xl font-semibold text-[#184A20] sm:text-4xl">
              {dueDate}
            </p>
            <p className="mt-3 text-sm text-[#526158]">
              {lang === 'en'
                ? `You are about ${weeks} weeks and ${days} days pregnant today.`
                : `આજે આશરે ${weeks} અઠવાડિયા અને ${days} દિવસની ગર્ભાવસ્થા છે.`}
            </p>
          </>
        ) : (
          <div className="flex items-start gap-3">
            <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-[#3E8E97]" />
            <p className={`text-sm leading-relaxed ${hasDate ? 'text-red-700' : 'text-[#526158]'}`}>
              {hasDate
                ? lang === 'en'
                  ? 'Please choose a date within the last 42 weeks.'
                  : 'કૃપા કરીને છેલ્લા ૪૨ અઠવાડિયાની અંદરની તારીખ પસંદ કરો.'
                : lang === 'en'
                  ? 'Choose a date to see your estimated due date.'
                  : 'ડિલિવરીની અંદાજિત તારીખ જોવા માટે તારીખ પસંદ કરો.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
