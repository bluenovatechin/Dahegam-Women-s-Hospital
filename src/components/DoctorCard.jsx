import { ArrowRight, Award, Phone, Stethoscope } from 'lucide-react';
import { Link } from 'react-router-dom';
import { contact } from '../../data.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import { asset } from '../utils/asset.js';

const INITIALS_MAP = {
  'dr-keyur-patel': 'KP',
  'dr-kiran-parekh': 'KP',
  'dr-akash-sutariya': 'AS',
};

export function DoctorCard({ doctor, detailed = false }) {
  const { lang, t } = useLanguage();
  const initials = INITIALS_MAP[doctor.id] || 'DR';
  const profileUrl = `/doctors/${doctor.id}`;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-[#E3EAE5] bg-white p-7 shadow-[0_14px_45px_-28px_rgba(24,74,32,0.18)] transition-all duration-500 hover:-translate-y-1 hover:border-[#64B1B9]/70 hover:shadow-[0_22px_55px_-26px_rgba(24,74,32,0.24)] sm:p-8">
      {/* Subtle botanical top accent hairline */}
      <div
        className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#184A20] via-[#64B1B9] to-[#409FCB] opacity-80"
        aria-hidden="true"
      />

      {/* Clickable header navigates to full doctor profile */}
      <Link
        to={profileUrl}
        className="flex flex-col items-start gap-5 focus:outline-none sm:flex-row sm:items-center"
        aria-label={`View profile of ${doctor.name.en}`}
      >
        <div className="relative flex h-24 w-20 shrink-0 items-center justify-center overflow-hidden arch-frame border border-[#DCE8E0] bg-gradient-to-b from-[#F4F8F5] via-white to-[#EFF7F8]">
          {doctor.photo ? (
            <img
              src={asset(doctor.photo)}
              alt={t(doctor.name)}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <span className="font-display text-3xl font-semibold tracking-wider text-[#184A20]">
              {initials}
            </span>
          )}
          <span
            className="absolute -bottom-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-white bg-[#409FCB] text-white shadow-sm"
            aria-hidden="true"
          >
            <Stethoscope className="h-3 w-3" />
          </span>
        </div>

        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3E8E97]">
            {t(doctor.specialty)}
          </p>
          <h3 className="font-display mt-1 text-3xl font-semibold text-[#142018] transition-colors group-hover:text-[#184A20] sm:text-[32px]">
            {t(doctor.name)}
          </h3>
          <p className="font-gu mt-1 text-sm font-medium text-[#526158]">
            {lang === 'en' ? doctor.name.gu : doctor.name.en}
          </p>
        </div>
      </Link>

      {/* Credentials block */}
      <div className="mt-6 flex flex-wrap items-center gap-2.5">
        {doctor.qualification ? (
          <>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4E6E8] bg-[#EFF7F8] px-3.5 py-1.5 text-xs font-semibold text-[#1A6481]">
              <Award className="h-3.5 w-3.5" />
              <span>{doctor.qualification.en}</span>
            </span>
            <span className="font-gu inline-flex items-center rounded-full border border-[#DCE6DF] bg-[#F5F9F6] px-3.5 py-1.5 text-xs font-medium text-[#184A20]">
              {doctor.qualification.gu}
            </span>
          </>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4E6E8] bg-[#EFF7F8] px-3.5 py-1.5 text-xs font-semibold text-[#1A6481]">
            <Award className="h-3.5 w-3.5" />
            <span>{t(doctor.specialty)}</span>
          </span>
        )}
      </div>

      {detailed && (
        <div className="mt-6 space-y-4 border-t border-[#ECF1EE] pt-5 text-sm leading-relaxed text-[#526158]">
          <p>{t(doctor.bio)}</p>

          <div className="rounded-2xl border border-[#EDF2EE] bg-[#FAFCFA] p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#78887E]">
              {lang === 'en' ? 'Listed On Official Materials' : 'સત્તાવાર સાહિત્યમાં નોંધ'}
            </p>
            <ul className="mt-2.5 space-y-1.5 text-xs text-[#526158]">
              {doctor.appearsIn.map((item) => (
                <li key={item.file} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#64B1B9]" />
                  <span>{item.location}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-7">
        <Link
          to={profileUrl}
          className="inline-flex items-center gap-2 rounded-full bg-[#184A20] px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-[#113517]"
        >
          <span>{lang === 'en' ? 'View Profile' : 'પ્રોફાઈલ જુઓ'}</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>

        <a
          href={contact.phone.telHref}
          className="inline-flex items-center gap-2 rounded-full border border-[#184A20]/20 bg-white px-4.5 py-2.5 text-sm font-medium text-[#184A20] transition-all hover:border-[#184A20] hover:bg-[#F5F9F6]"
        >
          <Phone className="h-3.5 w-3.5" />
          <span>{lang === 'en' ? 'Call' : 'કૉલ'}</span>
        </a>
      </div>
    </article>
  );
}
