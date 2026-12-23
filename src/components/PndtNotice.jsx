import { pndtNotice } from '../../data.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import { Reveal } from './Reveal.jsx';

/** PC & PNDT notice, as displayed at reception. */
export function PndtNotice() {
  const { t } = useLanguage();
  return (
    <Reveal className="mt-10 rounded-[2rem] border border-[#D4E6E8] bg-[#EFF7F8] p-7 sm:p-9">
      <h2 className="text-base font-semibold text-[#1A6481]">{t(pndtNotice.title)}</h2>
      <div className="mt-3 space-y-2 text-sm leading-relaxed text-[#314037]">
        {pndtNotice.lines.map((line) => (
          <p key={line.en}>{t(line)}</p>
        ))}
      </div>
    </Reveal>
  );
}
