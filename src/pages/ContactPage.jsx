import { motion } from 'framer-motion';
import { ArrowUpRight, Check, CheckCircle2, Copy, MapPin, Phone, Send } from 'lucide-react';
import { useState } from 'react';
import { contact, hospital, patientIntakeFields } from '../../data.js';
import { LotusDivider } from '../components/IndianMotifs.jsx';
import { PageHeader } from '../components/PageHeader.jsx';
import { PageTransition, Reveal } from '../components/Reveal.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

export function ContactPage() {
  const { lang, t } = useLanguage();
  const [copiedKey, setCopiedKey] = useState(null);
  const [form, setForm] = useState({ name: '', mobile: '', age: '', address: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${hospital.name.en}, ${contact.address.en.full}`
  )}`;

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
            <div className="rounded-[2rem] border border-[#E3EAE5] bg-white p-7 shadow-[0_14px_45px_-28px_rgba(24,74,32,0.16)]">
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
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href={mapsUrl}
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
                    {lang === 'en' ? 'Details Recorded (Preview)' : 'વિગત નોંધાઈ ગઈ છે'}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#526158]">
                    {lang === 'en'
                      ? `Thank you, ${form.name}. Online form submission is in preview mode (not yet connected to a hospital email/backend). For immediate appointment confirmation, please call ${contact.phone.display}.`
                      : `આભાર, ${form.name}. ઓનલાઈન ફોર્મ હાલમાં પ્રિવ્યૂ મોડમાં છે. તાત્કાલિક એપોઇન્ટમેન્ટ માટે કૃપા કરીને ${contact.phone.display} પર કૉલ કરો.`}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={contact.phone.telHref}
                      className="inline-flex items-center gap-2 rounded-full bg-[#184A20] px-6 py-3 text-sm font-medium text-white"
                    >
                      <Phone className="h-4 w-4" />
                      <span>{contact.phone.display}</span>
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
                    <Send className="h-4 w-4" />
                    <span>{lang === 'en' ? 'Submit Inquiry' : 'વિગત મોકલો'}</span>
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
