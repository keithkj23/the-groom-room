"use client";
import { useState } from "react";
import Link from "next/link";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", barber: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass = "w-full px-4 py-3 rounded-lg border border-[var(--border)] bg-[var(--dark)] text-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--gold)]/40 focus:border-[var(--gold)] transition-colors placeholder-[var(--medium-gray)]";

  return (
    <>
      {/* Header */}
      <section className="bg-[var(--black)] py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)] block mb-3" style={{ fontFamily: "'DM Sans', sans-serif" }}>Get in Touch</span>
          <h1 className="text-5xl md:text-6xl font-bold text-white" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}>
            Book Your Cut
          </h1>
          <p className="text-[var(--medium-gray)] mt-4 max-w-xl mx-auto" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Book online, call us, or just walk in. However you get here, we will make sure you leave looking sharp.
          </p>
        </div>
        <div className="h-1 bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent mt-16 max-w-md mx-auto" />
      </section>

      {/* Book Online Banner */}
      <section className="bg-[var(--gold)]">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          <span className="text-[var(--black)] font-bold text-sm uppercase tracking-wider" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Prefer online booking? Use our scheduling tool
          </span>
          <button className="px-6 py-2 bg-[var(--black)] text-[var(--gold)] font-bold text-sm uppercase tracking-wider rounded hover:bg-[var(--dark)] transition-colors" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Book on Booksy
          </button>
        </div>
      </section>

      {/* Contact Content */}
      <section className="bg-[var(--dark)]">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

            {/* Contact Form */}
            <div className="bg-[var(--black)] rounded-lg p-8 border border-[var(--border)]">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="text-5xl mb-4">✂️</div>
                  <h3 className="text-3xl font-bold text-white mb-2" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}>
                    Message Sent
                  </h3>
                  <p className="text-[var(--medium-gray)]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    We will get back to you shortly. For faster booking, use Booksy or give us a call.
                  </p>
                </div>
              ) : (
                <>
                  <h2 className="text-3xl font-bold text-white mb-6" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}>
                    Send Us a Message
                  </h2>
                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="text" required placeholder="Your Name" value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className={inputClass}
                      />
                      <input
                        type="tel" placeholder="Phone Number" value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                    <input
                      type="email" required placeholder="Email Address" value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={inputClass}
                    />
                    <select
                      value={form.barber}
                      onChange={(e) => setForm({ ...form, barber: e.target.value })}
                      className={inputClass}
                    >
                      <option value="">Preferred Barber (optional)</option>
                      <option value="marcus">Marcus — Fades & Skin Tapers</option>
                      <option value="kai">Kai — Textured Cuts & Kids</option>
                      <option value="dre">Dre — Beard Design & Shaves</option>
                      <option value="vic">Vic — Classic Cuts & Styling</option>
                      <option value="any">No Preference</option>
                    </select>
                    <textarea
                      placeholder="What are you looking for? Any details help us prepare..." rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className={`${inputClass} resize-none`}
                    />
                    <button
                      type="submit"
                      className="w-full py-4 bg-[var(--gold)] text-[var(--black)] font-bold uppercase tracking-wider text-sm hover:bg-[var(--gold-light)] transition-colors rounded"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      Send Message
                    </button>
                    <p className="text-xs text-[var(--medium-gray)] text-center" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                      By submitting this form, you agree to our <Link href="/privacy-policy" className="text-[var(--gold)] underline">Privacy Policy</Link>.
                    </p>
                  </form>
                </>
              )}
            </div>

            {/* Contact Info & Map */}
            <div className="flex flex-col gap-8">
              <div className="bg-[var(--black)] rounded-lg p-8 border border-[var(--border)]">
                <h3 className="text-2xl font-bold text-white mb-6" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}>
                  Shop Info
                </h3>
                <div className="flex flex-col gap-5">
                  <div className="flex items-start gap-4">
                    <span className="text-2xl">📍</span>
                    <div>
                      <div className="font-semibold text-white text-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>Address</div>
                      <div className="text-[var(--medium-gray)] text-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>1847 N Milwaukee Ave<br />Chicago, IL 60647 (Wicker Park)</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-2xl">📞</span>
                    <div>
                      <div className="font-semibold text-white text-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>Phone</div>
                      <a href="tel:+17735550321" className="text-[var(--gold)] font-semibold text-sm hover:text-[var(--gold-light)] transition-colors" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                        (773) 555-0321
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-2xl">📸</span>
                    <div>
                      <div className="font-semibold text-white text-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>Instagram</div>
                      <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-[var(--gold)] font-semibold text-sm hover:text-[var(--gold-light)] transition-colors" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                        @thegroomroomchi
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-2xl">🕐</span>
                    <div>
                      <div className="font-semibold text-white text-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>Hours</div>
                      <div className="text-[var(--medium-gray)] text-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                        Tuesday – Friday: 9:00 AM – 7:00 PM<br />
                        Saturday: 8:00 AM – 5:00 PM<br />
                        Sunday: 10:00 AM – 3:00 PM<br />
                        Monday: Closed
                      </div>
                    </div>
                  </div>
                  <div className="mt-2 p-4 bg-[var(--dark)] rounded-lg border border-[var(--border)]">
                    <p className="text-xs text-[var(--medium-gray)]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                      <span className="text-[var(--gold)] font-bold">Walk-in Policy:</span> Walk-ins are always welcome on a first-come, first-served basis. Appointments are recommended to guarantee your spot, especially on Saturdays.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-lg overflow-hidden border border-[var(--border)]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2968.5!2d-87.6877!3d41.9131!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880fd2a4b5cf2e53%3A0xabcdef1234567890!2s1847%20N%20Milwaukee%20Ave%2C%20Chicago%2C%20IL%2060647!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                  width="100%"
                  height="280"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Shop Location"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
