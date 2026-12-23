import { motion } from 'framer-motion';
import { ArrowUpRight, Check, CheckCircle2, ChevronDown, Clock, Copy, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { contact, hospitalPhotos, patientIntakeFields } from '../../data.js';
import { LotusDivider } from '../components/IndianMotifs.jsx';
import { PageHeader } from '../components/PageHeader.jsx';
import { PageTransition, Reveal } from '../components/Reveal.jsx';
import { faqs } from '../content/faqs.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import { asset } from '../utils/asset.js';
import { greeting, whatsappUrl } from '../utils/whatsapp.js';

export function ContactPage() {
  const { lang, t } = useLanguage();
  const [copiedKey, setCopiedKey] = useState(null);
  const [form, setForm] = useState({ name: '', mobile: '', age: '', address: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const inquiryUrl = whatsappUrl(
    [
      lang === 'en' ? 'Hello, please call me back about a consultation.' : 'નમસ્તે, પરામર્શ માટે મને ફોન કરશો.',
      ...['name', 'mobile', 'age', 'address']
        .filter((id) => form[id].trim())
        .map((id) => `${t(patientIntakeFields.find((f) => f.id === id).label)}: ${form[id].trim()}`),
    ].join('\n')
  );

  const handleCopy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // clipboard unsupported fallback
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = lang === 'en' ? 'Please enter patient name.' : 'કૃપા કરીને નામ લખો.';
    }
    const digits = form.mobile.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.mobile =
        lang === 'en'
          ? 'Please enter a valid 10-digit mobile number.'
          : 'કૃપા કરીને માન્ય ૧૦ અંકનો મોબાઈલ નંબર લખો.';
    }
    if (form.age && (Number(form.age) < 1 || Number(form.age) > 120)) {
      nextErrors.age = lang === 'en' ? 'Enter a valid age.' : 'માન્ય ઉંમર લખો.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    window.open(inquiryUrl, '_blank', 'noopener');
    setSubmitted(true);
  };

  const fieldLabel = (id) => {
    const found = patientIntakeFields.find((f) => f.id === id);
    return found ? t(found.label) : id;
  };

  return (
    <PageTransition>
      <PageHeader
        eyebrow={lang === 'en' ? 'Get In Touch' : 'સંપર્ક'}
        title={lang === 'en' ? 'Visit or Call Us' : 'મુલાકાત લો અથવા કૉલ કરો'}
        subtitle={
          lang === 'en'
            ? 'Located near Nehru Chowkdi in Dahegam, Gandhinagar. Call directly for appointments and hospital inquiries.'
            : 'દહેગામ, ગાંધીનગરમાં નેહરૂ ચોકડી પાસે સ્થિત. એપોઇન્ટમેન્ટ અને પૂછપરછ માટે સીધો કૉલ કરો.'
        }
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Info Column */}
          <Reveal className="lg:col-span-5 space-y-6">
            {/* Phone Card */}
            <div className="rounded-[2rem] border border-[#E3EAE5] bg-[#FAFBFA] p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#184A20] text-white">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3E8E97]">
                    {lang === 'en' ? 'Hospital Phone' : 'હોસ્પિટલ ફોન'}
                  </p>
                  <a
                    href={contact.phone.telHref}
                    className="font-display text-2xl font-semibold text-[#142018] tabular-nums hover:text-[#184A20]"
                  >
                    {contact.phone.display}
                  </a>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href={contact.phone.telHref}
                  className="inline-flex items-center gap-2 rounded-full bg-[#184A20] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#113517] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>{lang === 'en' ? 'Call Now' : 'હવે કૉલ કરો'}</span>
                </a>
                <a
                  href={whatsappUrl(t(greeting))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#184A20] bg-white px-5 py-2.5 text-xs font-semibold text-[#184A20] transition-colors hover:bg-[#F5F9F6]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(contact.phone.display, 'phone')}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D4E0D8] bg-white px-4 py-2.5 text-xs font-semibold text-[#184A20] hover:bg-[#F5F9F6] cursor-pointer"
                >
                  {copiedKey === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>{lang === 'en' ? 'Copied' : 'કૉપી થયું'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{lang === 'en' ? 'Copy Number' : 'નંબર કૉપી'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Address Card */}
            <div className="overflow-hidden rounded-[2rem] border border-[#E3EAE5] bg-white p-7 shadow-[0_14px_45px_-28px_rgba(24,74,32,0.16)]">
              <img
                src={asset(hospitalPhotos.entrance.src)}
                alt={hospitalPhotos.entrance.alt}
                width="1400"
                height="1050"
                loading="lazy"
                className="-mx-7 -mt-7 mb-7 aspect-[5/3] w-[calc(100%+3.5rem)] max-w-none object-cover object-top"
              />
              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EFF7F8] text-[#3E8E97]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3E8E97]">
                    {lang === 'en' ? 'Address' : 'સરનામું'}
                  </p>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-[#142018]">
                    {contact.address.en.full}
                  </p>
                  <p className="font-gu mt-3 text-sm leading-relaxed text-[#526158] border-t border-[#EDF2EE] pt-3">
                    {contact.address.gu.full}
                  </p>
                  <p className="mt-3 border-t border-[#EDF2EE] pt-3 text-sm leading-relaxed text-[#526158]">
                    {t(contact.pharmacy)}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href={contact.maps.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF7F8] px-4.5 py-2.5 text-xs font-semibold text-[#1A6481] hover:bg-[#1A6481] hover:text-white transition-colors"
                >
                  <span>{lang === 'en' ? 'Open in Google Maps' : 'ગૂગલ મેપ્સ'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      lang === 'en' ? contact.address.en.full : contact.address.gu.full,
                      'address'
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D4E0D8] bg-white px-4 py-2.5 text-xs font-semibold text-[#184A20] hover:bg-[#F5F9F6] cursor-pointer"
                >
                  {copiedKey === 'address' ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>{lang === 'en' ? 'Copied' : 'કૉપી થયું'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{lang === 'en' ? 'Copy Address' : 'સરનામું કૉપી'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </Reveal>

          {/* Right Patient Inquiry Form (uses the exact 4 intake fields from the folder cover) */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-[2rem] border border-[#E3EAE5] bg-white p-7 shadow-[0_18px_50px_-30px_rgba(24,74,32,0.18)] sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#3E8E97]">
                {lang === 'en' ? 'Patient Registration Form' : 'દર્દી નોંધણી ફોર્મ'}
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold text-[#142018]">
                {lang === 'en' ? 'Request a Consultation Callback' : 'પરામર્શ માટે વિગત મોકલો'}
              </h2>
              <LotusDivider align="left" className="my-4" />

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-3xl border border-[#DCE8E0] bg-[#F5F9F6] p-8 text-center"
                >
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#184A20] text-white">
                    <CheckCircle2 className="h-6 w-6" />
                  </span>
                  <h3 className="font-display mt-4 text-2xl font-semibold text-[#142018]">
                    {lang === 'en' ? 'One Last Step' : 'હવે છેલ્લું પગલું'}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#526158]">
                    {lang === 'en'
                      ? `Press send in WhatsApp to send your details to the hospital. If WhatsApp did not open, use the button below or call ${contact.phone.display}.`
                      : `આપની વિગત હોસ્પિટલને મોકલવા WhatsApp માં સેન્ડ દબાવો. WhatsApp ન ખુલે તો નીચેનું બટન દબાવો અથવા ${contact.phone.display} પર કૉલ કરો.`}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={inquiryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#184A20] px-6 py-3 text-sm font-medium text-white"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>{lang === 'en' ? 'Open WhatsApp' : 'WhatsApp ખોલો'}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({ name: '', mobile: '', age: '', address: '' });
                      }}
                      className="rounded-full border border-[#D4E0D8] bg-white px-5 py-3 text-sm font-medium text-[#184A20] cursor-pointer"
                    >
                      {lang === 'en' ? 'Submit Another' : 'નવું ફોર્મ ભરો'}
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                  <div>
                    <label
                      htmlFor="patient-name"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#314037]"
                    >
                      {fieldLabel('name')} *
                    </label>
                    <input
                      id="patient-name"
                      autoComplete="name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder={lang === 'en' ? 'Enter full name' : 'પૂરું નામ લખો'}
                      className="w-full rounded-2xl border border-[#DCE6DF] bg-[#FAFCFA] px-4 py-3 text-sm text-[#142018] outline-none transition-colors focus:border-[#184A20] focus:bg-white"
                    />
                    {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="patient-mobile"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#314037]"
                      >
                        {fieldLabel('mobile')} *
                      </label>
                      <input
                        id="patient-mobile"
                        autoComplete="tel"
                        type="tel"
                        value={form.mobile}
                        onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full rounded-2xl border border-[#DCE6DF] bg-[#FAFCFA] px-4 py-3 text-sm text-[#142018] outline-none transition-colors focus:border-[#184A20] focus:bg-white"
                      />
                      {errors.mobile && (
                        <p className="mt-1 text-xs text-red-600">{errors.mobile}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="patient-age"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#314037]"
                      >
                        {fieldLabel('age')}
                      </label>
                      <input
                        id="patient-age"
                        type="number"
                        min="1"
                        max="120"
                        value={form.age}
                        onChange={(e) => setForm({ ...form, age: e.target.value })}
                        placeholder={lang === 'en' ? 'Years' : 'વર્ષ'}
                        className="w-full rounded-2xl border border-[#DCE6DF] bg-[#FAFCFA] px-4 py-3 text-sm text-[#142018] outline-none transition-colors focus:border-[#184A20] focus:bg-white"
                      />
                      {errors.age && <p className="mt-1 text-xs text-red-600">{errors.age}</p>}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="patient-address"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#314037]"
                    >
                      {fieldLabel('address')}
                    </label>
                    <textarea
                      id="patient-address"
                      autoComplete="street-address"
                      rows="3"
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      placeholder={
                        lang === 'en' ? 'Area, city or full address' : 'વિસ્તાર, શહેર અથવા પૂરું સરનામું'
                      }
                      className="w-full resize-none rounded-2xl border border-[#DCE6DF] bg-[#FAFCFA] px-4 py-3 text-sm text-[#142018] outline-none transition-colors focus:border-[#184A20] focus:bg-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#184A20] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(24,74,32,0.45)] transition-all hover:bg-[#113517] cursor-pointer sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{lang === 'en' ? 'Send on WhatsApp' : 'WhatsApp પર મોકલો'}</span>
                  </button>
                  <p className="text-sm leading-relaxed text-[#526158]">
                    {lang === 'en'
                      ? 'This opens WhatsApp with your details filled in. '
                      : 'આપની વિગતો સાથે WhatsApp ખુલશે. '}
                    <Link to="/privacy" className="font-semibold text-[#184A20] underline">
                      {lang === 'en' ? 'Privacy Policy' : 'પ્રાઇવસી પોલિસી'}
                    </Link>
                  </p>
                </form>
              )}
            </div>

            {/* Hospital Hours */}
            <div className="mt-6 rounded-[2rem] border border-[#E3EAE5] bg-[#FAFBFA] p-7 sm:px-10">
              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EFF7F8] text-[#3E8E97]">
                  <Clock className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3E8E97]">
                    {lang === 'en' ? 'Hospital Hours' : 'હોસ્પિટલનો સમય'}
                  </h2>
                  <p className="mt-2 text-sm font-semibold text-[#184A20]">
                    {t(contact.hours.emergency)}
                  </p>
                  <p className="mt-3 border-t border-[#E3EAE5] pt-3 text-sm text-[#526158]">
                    <span className="font-semibold text-[#142018]">
                      {lang === 'en' ? 'OPD timings: ' : 'ઓપીડીનો સમય: '}
                    </span>
                    {contact.hours.opd
                      ? t(contact.hours.opd)
                      : lang === 'en'
                        ? 'please call reception to confirm'
                        : 'જાણવા માટે રિસેપ્શન પર કૉલ કરો'}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Map */}
      <section className="bg-white pb-16 sm:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold text-[#142018] sm:text-4xl">
            {lang === 'en' ? 'Find Us on the Map' : 'નકશામાં અમારું સ્થાન'}
          </h2>
          <LotusDivider align="left" className="my-5" />
          <iframe
            src={`${contact.maps.embed}&hl=${lang}`}
            title={lang === 'en' ? 'Map showing the hospital location' : 'હોસ્પિટલનું સ્થાન બતાવતો નકશો'}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-80 w-full rounded-[2rem] border border-[#E3EAE5] bg-[#F5F9F6] sm:h-[420px]"
          />
        </div>
      </section>

      {/* Common Questions */}
      <section className="border-t border-[#E3EAE5] bg-[#FAFBFA] py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-center text-3xl font-semibold text-[#142018] sm:text-4xl">
            {lang === 'en' ? 'Common Questions' : 'વારંવાર પૂછાતા પ્રશ્નો'}
          </h2>
          <LotusDivider className="my-5" />
          <div className="divide-y divide-[#E3EAE5] border-y border-[#E3EAE5]">
            {faqs.map((faq) => (
              <details key={faq.q.en} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-base font-semibold text-[#142018] hover:text-[#184A20] [&::-webkit-details-marker]:hidden">
                  <span>{t(faq.q)}</span>
                  <ChevronDown className="h-5 w-5 shrink-0 text-[#3E8E97] transition-transform group-open:rotate-180" />
                </summary>
                <p className="pb-6 text-base leading-relaxed text-[#526158]">{t(faq.a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
