import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { CONTACT_INFO } from '../data/siteData';

const ENQUIRY_TYPES = [
  'Feature Film Shooting',
  'Documentary Production',
  'Cultural Photography & Stills',
  'Ritual & Costume Consultation',
  'General / Festival Enquiry',
] as const;

interface FormState {
  name: string;
  email: string;
  phone: string;
  enquiryType: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  phone: '',
  enquiryType: ENQUIRY_TYPES[0],
  message: '',
};

export function ContactPage() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageMeta
        title="Contact & Film Enquiries — Rama Raghava"
        description="Submit enquiries for feature film shooting, documentary production, cultural photography, and Theyyam ritual consultation with Rama Raghava."
      />

      {/* Page Header */}
      <section className="pt-36 pb-16 fire-hero-bg border-b border-[#E8A842]/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10" data-aos="fade-up" data-aos-duration="850">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#E8A842] mb-4">
            Production Desk &amp; Bookings
          </p>
          <h1 className="font-ornate text-4xl sm:text-5xl lg:text-6xl text-[#FDF4E7] leading-tight">
            Film &amp; Documentary
            <span className="block font-editorial italic font-normal text-[#E8A842] text-5xl sm:text-6xl lg:text-7xl mt-1">
              Enquiries
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-base text-[#DEC6B0] leading-relaxed">
            {CONTACT_INFO.responseNote}
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 lg:py-28 fire-section-warm">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: Production Contact Details */}
          <div className="lg:col-span-5" data-aos="fade-up" data-aos-duration="900">
            <div className="border border-[#E8A842]/25 bg-[#230B07] p-8 sm:p-10">
              <h2 className="font-editorial text-3xl text-[#FDF4E7]">Direct Representation</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#DEC6B0]">
                Share your production schedule, shooting location, and required Theyyam tradition
                for an accurate briefing on preparation, ritual protocols, and team requirements.
              </p>

              <ul className="mt-8 space-y-5 text-sm">
                <li className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-[#E8A842] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.24em] text-[#DEC6B0]">
                      Address
                    </span>
                    <span className="text-[#FDF4E7] font-editorial text-xl mt-0.5 block">
                      {CONTACT_INFO.name}
                    </span>
                    <span className="text-[#FDF4E7]/90 block">{CONTACT_INFO.address}</span>
                    <span className="text-[#E8A842] text-xs block mt-0.5">
                      Tulu Nadu &amp; North Malabar
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-[#E8A842] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.24em] text-[#DEC6B0]">
                      Email
                    </span>
                    <span className="text-[#FDF4E7] mt-0.5 block">{CONTACT_INFO.email}</span>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-[#E8A842] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.24em] text-[#DEC6B0]">
                      Phone / WhatsApp
                    </span>
                    <span className="text-[#FDF4E7] mt-0.5 block">{CONTACT_INFO.phone}</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Right: Enquiry Form */}
          <div className="lg:col-span-7" data-aos="fade-left" data-aos-duration="900">
            <div className="border border-[#E8A842]/25 bg-[#230B07] p-8 sm:p-10">
              {submitted ? (
                <div className="py-12 text-center">
                  <CheckCircle2 className="w-12 h-12 text-[#E8A842] mx-auto" />
                  <h2 className="mt-5 font-editorial text-3xl sm:text-4xl text-[#FDF4E7]">
                    Enquiry Received
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-[#DEC6B0] max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="text-[#FDF4E7]">{form.name}</span>. Your{' '}
                    <span className="text-[#E8A842]">{form.enquiryType}</span> enquiry for{' '}
                    <span className="text-[#FDF4E7]">{CONTACT_INFO.name}</span> has been recorded.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setForm(INITIAL_FORM);
                      setSubmitted(false);
                    }}
                    className="mt-8 px-7 py-3 border border-[#E8A842]/50 hover:border-[#E8A842] text-xs uppercase tracking-[0.22em] text-[#FDF4E7] hover:text-[#E8A842] transition-colors"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-[11px] uppercase tracking-[0.24em] text-[#E8A842] mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Director / Producer Name"
                        className="w-full bg-[#2F100A] border border-[#E8A842]/25 focus:border-[#E8A842] px-4 py-3.5 text-sm text-[#FDF4E7] placeholder:text-[#DEC6B0]/50 focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[11px] uppercase tracking-[0.24em] text-[#E8A842] mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="name@productionhouse.com"
                        className="w-full bg-[#2F100A] border border-[#E8A842]/25 focus:border-[#E8A842] px-4 py-3.5 text-sm text-[#FDF4E7] placeholder:text-[#DEC6B0]/50 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-[11px] uppercase tracking-[0.24em] text-[#E8A842] mb-2"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full bg-[#2F100A] border border-[#E8A842]/25 focus:border-[#E8A842] px-4 py-3.5 text-sm text-[#FDF4E7] placeholder:text-[#DEC6B0]/50 focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enquiryType"
                        className="block text-[11px] uppercase tracking-[0.24em] text-[#E8A842] mb-2"
                      >
                        Enquiry Type *
                      </label>
                      <select
                        id="enquiryType"
                        name="enquiryType"
                        value={form.enquiryType}
                        onChange={(e) => setForm({ ...form, enquiryType: e.target.value })}
                        className="w-full bg-[#2F100A] border border-[#E8A842]/25 focus:border-[#E8A842] px-4 py-3.5 text-sm text-[#FDF4E7] focus:outline-none transition-colors"
                      >
                        {ENQUIRY_TYPES.map((option) => (
                          <option key={option} value={option} className="bg-[#2F100A]">
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-[11px] uppercase tracking-[0.24em] text-[#E8A842] mb-2"
                    >
                      Project Brief &amp; Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Share your film or documentary concept, proposed shoot dates, location, and any specific Theyyam tradition..."
                      className="w-full bg-[#2F100A] border border-[#E8A842]/25 focus:border-[#E8A842] px-4 py-3.5 text-sm text-[#FDF4E7] placeholder:text-[#DEC6B0]/50 focus:outline-none transition-colors resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#D9381E] hover:bg-[#A6220E] text-[#FDF4E7] text-xs uppercase tracking-[0.24em] shadow-[0_8px_28px_rgba(217,56,30,0.4)] transition-colors duration-300"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Film Enquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
