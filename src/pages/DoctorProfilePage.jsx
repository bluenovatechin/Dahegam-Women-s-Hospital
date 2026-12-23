import {
  ArrowLeft,
  ArrowRight,
  Award,
  Clock,
  FileBadge2,
  Globe,
  MapPin,
  Phone,
  Stethoscope,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { contact, doctors, hospitalPhotos } from '../../data.js';
import { DoctorCard } from '../components/DoctorCard.jsx';
import { LotusDivider, SubtleMandalaRing } from '../components/IndianMotifs.jsx';
import { PageTransition, Reveal, StaggerGroup, StaggerItem } from '../components/Reveal.jsx';
import { ServiceIcon } from '../components/ServiceIcon.jsx';
import { servicePath } from '../content/treatmentGuides.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import { asset } from '../utils/asset.js';

const INITIALS_MAP = {
  'dr-keyur-patel': 'KP',
  'dr-kiran-parekh': 'KP',
  'dr-aakash-sutariya': 'AS',
};

export function DoctorProfilePage() {
  const { doctorId } = useParams();
  const { lang, t } = useLanguage();

  const doctor = doctors.find((d) => d.id === doctorId);
  const otherDoctors = doctors.filter((d) => d.id !== doctorId);

  if (!doctor) {
    return (
      <PageTransition>
        <section className="bg-white pt-36 pb-24 text-center px-4">
          <div className="mx-auto max-w-xl">
            <h1 className="font-display text-4xl font-semibold text-[#142018]">
              {lang === 'en' ? 'Doctor Profile Not Found' : 'ડૉક્ટરની પ્રોફાઈલ મળી નથી'}
            </h1>
            <p className="mt-3 text-sm text-[#526158]">
              {lang === 'en'
                ? 'Please browse all specialists and leadership members below.'
                : 'કૃપા કરીને નીચે અમારા તમામ ડૉક્ટર્સની યાદી જુઓ.'}
            </p>
            <Link
              to="/doctors"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#184A20] px-6 py-3 text-sm font-medium text-white hover:bg-[#113517]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{lang === 'en' ? 'View All Doctors' : 'તમામ ડૉક્ટર્સ જુઓ'}</span>
            </Link>
          </div>
        </section>
      </PageTransition>
    );
  }

  const initials = INITIALS_MAP[doctor.id] || 'DR';
  const focusAreas = doctor.focusAreas || [];
  const pendingLabel = lang === 'en' ? 'To be updated' : 'ટૂંક સમયમાં ઉમેરાશે';

  const credentialItems = [
    {
      icon: Award,
      label: { en: 'Qualification', gu: 'લાયકાત' },
      value: doctor.qualification
        ? `${doctor.qualification.en} (${doctor.qualification.gu})`
        : t(doctor.specialty),
    },
    {
      icon: FileBadge2,
      label: { en: 'Registration No.', gu: 'રજિસ્ટ્રેશન નંબર' },
      value: doctor.registrationNumber || pendingLabel,
      muted: !doctor.registrationNumber,
    },
    {
      icon: Stethoscope,
      label: { en: 'Experience', gu: 'અનુભવ' },
      value: doctor.experienceYears
        ? `${doctor.experienceYears} ${lang === 'en' ? 'years' : 'વર્ષ'}`
        : pendingLabel,
      muted: !doctor.experienceYears,
    },
    {
      icon: Clock,
      label: { en: 'Consultation Hours', gu: 'મળવાનો સમય' },
      value: doctor.consultationTimings
        ? t(doctor.consultationTimings)
        : lang === 'en'
          ? 'Call reception to confirm'
          : 'સમય માટે રિસેપ્શન પર કૉલ કરો',
      muted: !doctor.consultationTimings,
    },
    {
      icon: Globe,
      label: { en: 'Languages', gu: 'ભાષાઓ' },
      value: (doctor.languages || ['English', 'ગુજરાતી']).join(' · '),
    },
  ];

  return (
    <PageTransition>
      {/* PROFILE HERO */}
      <section className="relative overflow-hidden border-b border-[#E3EAE5] bg-gradient-to-b from-[#F5F9F6] via-white to-white pt-28 pb-16 sm:pt-34 sm:pb-20">
        <div
          className="pointer-events-none absolute -top-28 -right-24 h-80 w-80 opacity-70 sm:h-[420px] sm:w-[420px]"
          aria-hidden="true"
        >
          <SubtleMandalaRing className="h-full w-full" />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-jaali opacity-40" aria-hidden="true" />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb + Back Link */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/doctors"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#184A20] hover:text-[#3E8E97] transition-colors"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              <span>{lang === 'en' ? 'Back to All Doctors' : 'તમામ ડૉક્ટર્સ પર પાછા જાઓ'}</span>
            </Link>

            <nav aria-label="Breadcrumb" className="text-xs text-[#67766C]">
              <Link to="/" className="hover:text-[#184A20]">
                {lang === 'en' ? 'Home' : 'હોમ'}
              </Link>
              <span className="mx-2">/</span>
              <Link to="/doctors" className="hover:text-[#184A20]">
                {lang === 'en' ? 'Doctors' : 'ડૉક્ટર્સ'}
              </Link>
              <span className="mx-2">/</span>
              <span className="font-semibold text-[#184A20]">{t(doctor.name)}</span>
            </nav>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Arched Portrait Frame (ready for real doctor photo in data.js) */}
            <Reveal className="flex justify-center lg:col-span-4 lg:justify-start">
              <div className="relative w-full max-w-[280px]">
                <div
                  className="pointer-events-none absolute -top-3 -right-3 bottom-3 left-3 arch-frame border border-[#C2A46C]/45"
                  aria-hidden="true"
                />
                <div className="relative flex aspect-[4/5] w-full flex-col items-center justify-center overflow-hidden arch-frame border border-[#DCE8E0] bg-gradient-to-b from-[#F4F8F5] via-white to-[#EFF7F8] shadow-[0_24px_60px_-28px_rgba(24,74,32,0.22)]">
                  {doctor.photo ? (
                    <img
                      src={asset(doctor.photo)}
                      alt={t(doctor.name)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <>
                      <img
                        src={asset('images/emblem-mark.png')}
                        alt=""
                        aria-hidden="true"
                        className="mb-3 h-14 w-14 object-contain opacity-25"
                      />
                      <span className="font-display text-6xl font-semibold tracking-wider text-[#184A20]">
                        {initials}
                      </span>
                      <span className="mt-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#6E7E74]">
                        {lang === 'en' ? 'Photo Coming Soon' : 'ફોટો ટૂંક સમયમાં'}
                      </span>
                    </>
                  )}
                </div>

                <span
                  className="absolute -bottom-2 right-5 flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-[#409FCB] text-white shadow-md"
                  aria-hidden="true"
                >
                  <Stethoscope className="h-5 w-5" />
                </span>
              </div>
            </Reveal>

            {/* Right Identity Column */}
            <Reveal delay={0.08} className="text-center lg:col-span-8 lg:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#3E8E97]">
                {t(doctor.specialty)}
              </p>
              <h1 className="font-display mt-2 text-4xl font-semibold tracking-tight text-[#142018] sm:text-5xl lg:text-6xl">
                {t(doctor.name)}
              </h1>
              <p className="font-gu mt-2 text-lg font-medium text-[#526158]">
                {lang === 'en' ? doctor.name.gu : doctor.name.en}
              </p>

              {/* Credential Badges */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
                {doctor.qualification ? (
                  <>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4E6E8] bg-[#EFF7F8] px-4 py-1.5 text-xs font-semibold text-[#1A6481]">
                      <Award className="h-3.5 w-3.5" />
                      <span>{doctor.qualification.en}</span>
                    </span>
                    <span className="font-gu inline-flex items-center rounded-full border border-[#DCE6DF] bg-[#F5F9F6] px-4 py-1.5 text-xs font-medium text-[#184A20]">
                      {doctor.qualification.gu}
                    </span>
                  </>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4E6E8] bg-[#EFF7F8] px-4 py-1.5 text-xs font-semibold text-[#1A6481]">
                    <Award className="h-3.5 w-3.5" />
                    <span>{t(doctor.specialty)}</span>
                  </span>
                )}
              </div>

              {doctor.tagline && (
                <p className="mt-5 text-base font-medium text-[#184A20] sm:text-lg">
                  {t(doctor.tagline)}
                </p>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
                <a
                  href={contact.phone.telHref}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#184A20] px-7 py-3.5 text-sm font-medium text-white shadow-[0_14px_30px_-10px_rgba(24,74,32,0.5)] transition-all hover:bg-[#113517] hover:-translate-y-0.5"
                >
                  <Phone className="h-4 w-4 transition-transform group-hover:rotate-12" />
                  <span className="tabular-nums">
                    {lang === 'en' ? 'Call' : 'કૉલ કરો'} {contact.phone.display}
                  </span>
                </a>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D4E0D8] bg-white px-6 py-3.5 text-sm font-medium text-[#184A20] transition-colors hover:border-[#184A20] hover:bg-[#F5F9F6]"
                >
                  <span>{lang === 'en' ? 'Request Callback' : 'સંપર્ક ફોર્મ'}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* BODY CONTENT */}
      <section className="bg-white py-16 sm:py-22">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Main Bio & Focus Areas */}
          <div className="space-y-10 lg:col-span-8">
            <Reveal>
              <div className="rounded-[2rem] border border-[#E3EAE5] bg-white p-7 sm:p-9">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#3E8E97]">
                  {lang === 'en' ? 'Profile Overview' : 'પ્રોફાઈલ પરિચય'}
                </p>
                <h2 className="font-display mt-2 text-3xl font-semibold text-[#142018]">
                  {lang === 'en' ? `About ${doctor.name.en}` : `${doctor.name.gu} વિશે`}
                </h2>
                <LotusDivider align="left" className="my-4" />
                <p className="text-base leading-relaxed text-[#526158]">
                  {t(doctor.bio)}
                </p>
                {doctor.roomPhoto && (
                  <figure className="mt-7">
                    <img
                      src={asset(hospitalPhotos[doctor.roomPhoto].src)}
                      alt={hospitalPhotos[doctor.roomPhoto].alt}
                      loading="lazy"
                      className="aspect-[4/3] w-full rounded-[1.75rem] border border-[#E3EAE5] object-cover"
                    />
                    <figcaption className="mt-3 px-1 text-sm font-semibold text-[#142018]">
                      {t(hospitalPhotos[doctor.roomPhoto].title)}
                    </figcaption>
                  </figure>
                )}
              </div>
            </Reveal>

            {focusAreas.length > 0 && (
              <Reveal delay={0.06}>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#3E8E97]">
                    {lang === 'en' ? 'Key Areas' : 'મુખ્ય સેવા ક્ષેત્રો'}
                  </p>
                  <h2 className="font-display mt-2 text-3xl font-semibold text-[#142018]">
                    {lang === 'en' ? 'Areas of Focus' : 'સારવાર અને જવાબદારીના ક્ષેત્રો'}
                  </h2>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {focusAreas.map((area) => (
                      <Link
                        key={area.id}
                        to={servicePath(area.id)}
                        className="group flex items-start gap-4 rounded-2xl border border-[#E3EAE5] bg-[#FAFBFA] p-5 transition-all hover:border-[#64B1B9] hover:bg-white hover:shadow-[0_14px_35px_-24px_rgba(24,74,32,0.2)]"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#184A20] shadow-xs transition-colors group-hover:bg-[#184A20] group-hover:text-white">
                          <ServiceIcon id={area.id} className="h-4.5 w-4.5" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#142018] group-hover:text-[#184A20]">
                            {t(area)}
                          </p>
                          <p className="font-gu mt-1 text-xs text-[#6B7B71]">
                            {lang === 'en' ? area.gu : area.en}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </Reveal>
            )}
          </div>

          {/* Right Sidebar: Credentials & Visit Info */}
          <aside className="space-y-6 lg:col-span-4">
            <Reveal>
              <div className="rounded-[2rem] border border-[#E3EAE5] bg-white p-6 shadow-[0_14px_45px_-28px_rgba(24,74,32,0.16)] sm:p-7">
                <h2 className="font-display text-2xl font-semibold text-[#142018]">
                  {lang === 'en' ? 'Credentials & Details' : 'લાયકાત અને વિગતો'}
                </h2>
                <div className="mt-5 space-y-4 divide-y divide-[#EFF3F0]">
                  {credentialItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.label.en} className="flex items-start gap-3 pt-4 first:pt-0">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFF7F8] text-[#1A6481]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#78887E]">
                            {t(item.label)}
                          </p>
                          <p
                            className={`mt-0.5 text-sm font-medium ${
                              item.muted ? 'text-[#78887E] italic' : 'text-[#142018]'
                            }`}
                          >
                            {item.value}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-[2rem] bg-[#184A20] p-7 text-white shadow-[0_22px_55px_-26px_rgba(24,74,32,0.5)]">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9ED4DA]">
                  {lang === 'en' ? 'Appointment Desk' : 'એપોઇન્ટમેન્ટ સંપર્ક'}
                </p>
                <p className="font-display mt-2 text-2xl font-semibold">
                  {lang === 'en' ? 'Book a Consultation' : 'પરામર્શ માટે કૉલ કરો'}
                </p>
                <div className="mt-4 flex items-start gap-2.5 text-xs leading-relaxed text-white/80">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9ED4DA]" />
                  <span>{lang === 'en' ? contact.address.en.full : contact.address.gu.full}</span>
                </div>
                <a
                  href={contact.phone.telHref}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#184A20] transition-transform hover:-translate-y-0.5"
                >
                  <Phone className="h-4 w-4 text-[#409FCB]" />
                  <span className="tabular-nums">{contact.phone.display}</span>
                </a>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* OTHER DOCTORS */}
      {otherDoctors.length > 0 && (
        <section className="border-t border-[#E3EAE5] bg-[#FAFBFA] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#3E8E97]">
                  {lang === 'en' ? 'Dahegam Women’s Hospital' : 'દહેગામ વુમન્સ હોસ્પિટલ'}
                </p>
                <h2 className="font-display mt-2 text-3xl font-semibold text-[#142018]">
                  {lang === 'en' ? 'Other Doctors & Leadership' : 'અન્ય ડૉક્ટર્સ અને મેનેજમેન્ટ'}
                </h2>
              </div>
              <Link
                to="/doctors"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#184A20] hover:text-[#3E8E97]"
              >
                <span>{lang === 'en' ? 'All Doctors' : 'તમામ ડૉક્ટર્સ'}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>

            <StaggerGroup className="mt-10 grid gap-7 md:grid-cols-2">
              {otherDoctors.map((other) => (
                <StaggerItem key={other.id}>
                  <DoctorCard doctor={other} />
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>
      )}
    </PageTransition>
  );
}
