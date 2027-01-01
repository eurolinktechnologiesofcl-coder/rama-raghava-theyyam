import { useState, type FormEvent } from 'react';
import { CheckCircle2, MapPin, Send } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { CONTACT_INFO } from '../data/siteData';

const TOPICS = [
  'Theyyam / Kola Ritual',
  'Kavu & Sano Invocation',
  'Tulu Nadu Heritage',
  'General Message',
] as const;

interface FormState {
  name: string;
  topic: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  topic: TOPICS[0],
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
        title="Contact — Rama Raghava | Rama Nilayam, Sulliya"
        description="Contact Rama Raghava at Rama Nilayam, Sulliya — Theyyam of Tulu Nadu & North Malabar."
      />

      {/* Page Header */}
      <section className="pt-36 pb-16 fire-hero-bg border-b border-[#E8A842]/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10" data-aos="fade-up" data-aos-duration="850">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#E8A842] mb-4">
            Rama Nilayam, Sulliya
          </p>
          <h1 className="font-ornate text-4xl sm:text-5xl lg:text-6xl text-[#FDF4E7] leading-tight">
            Contact
            <span className="block font-editorial italic font-normal text-[#E8A842] text-5xl sm:text-6xl lg:text-7xl mt-1">
              Rama Raghava
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-base text-[#DEC6B0] leading-relaxed">
            {CONTACT_INFO.responseNote}
          </p>
        </div>
      </section>

      {/* Contact Address & Message Form (No Phone / No Email) */}
      <section className="py-20 lg:py-28 fire-section-warm">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: Address Plaque */}
          <div className="lg:col-span-5" data-aos="fade-up" data-aos-duration="900">
            <div className="ornate-panel p-8 sm:p-10">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#E8A842] mb-3">
                Address
              </p>
              <h2 className="font-ornate text-3xl text-[#FDF4E7]">{CONTACT_INFO.name}</h2>

              <div className="ornament-rule my-6">
                <span className="text-[#E8A842] text-xs">❖</span>
              </div>

              <div className="flex items-start gap-4 text-base">
                <MapPin className="w-5 h-5 text-[#D9381E] shrink-0 mt-1" />
                <div>
                  <p className="text-[#FDF4E7] font-medium text-lg">{CONTACT_INFO.address}</p>
                  <p className="text-[#DEC6B0] text-sm mt-1">Tulu Nadu &amp; North Malabar</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Clean Message Form */}
          <div className="lg:col-span-7" data-aos="fade-left" data-aos-duration="900">
            <div className="ornate-panel p-8 sm:p-10">
              {submitted ? (
                <div className="py-12 text-center">
                  <CheckCircle2 className="w-12 h-12 text-[#E8A842] mx-auto" />
                  <h2 className="mt-5 font-editorial text-3xl sm:text-4xl text-[#FDF4E7]">
                    Message Sent
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-[#DEC6B0] max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="text-[#FDF4E7]">{form.name}</span>. Your message
                    regarding <span className="text-[#E8A842]">{form.topic}</span> has been noted.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setForm(INITIAL_FORM);
                      setSubmitted(false);
                    }}
                    className="mt-8 px-7 py-3 border border-[#E8A842]/50 hover:border-[#E8A842] text-xs uppercase tracking-[0.22em] text-[#FDF4E7] hover:text-[#E8A842] transition-colors"
                  >
                    Send Another Message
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
                        Your Name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Enter your name"
                        className="w-full bg-[#2F100A] border border-[#E8A842]/25 focus:border-[#E8A842] px-4 py-3.5 text-sm text-[#FDF4E7] placeholder:text-[#DEC6B0]/50 focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="topic"
                        className="block text-[11px] uppercase tracking-[0.24em] text-[#E8A842] mb-2"
                      >
                        Subject *
                      </label>
                      <select
                        id="topic"
                        name="topic"
                        value={form.topic}
                        onChange={(e) => setForm({ ...form, topic: e.target.value })}
                        className="w-full bg-[#2F100A] border border-[#E8A842]/25 focus:border-[#E8A842] px-4 py-3.5 text-sm text-[#FDF4E7] focus:outline-none transition-colors"
                      >
                        {TOPICS.map((option) => (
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
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Write your message..."
                      className="w-full bg-[#2F100A] border border-[#E8A842]/25 focus:border-[#E8A842] px-4 py-3.5 text-sm text-[#FDF4E7] placeholder:text-[#DEC6B0]/50 focus:outline-none transition-colors resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#D9381E] hover:bg-[#A6220E] text-[#FDF4E7] text-xs uppercase tracking-[0.24em] shadow-[0_8px_28px_rgba(217,56,30,0.4)] transition-colors duration-300"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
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
