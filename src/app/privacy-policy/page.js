export const metadata = {
  title: "Privacy Policy | The Groom Room",
  description: "Privacy policy for The Groom Room barbershop. Learn how we handle your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="bg-[var(--black)] py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold text-white" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}>
            Privacy Policy
          </h1>
          <p className="text-[var(--medium-gray)] mt-4" style={{ fontFamily: "'DM Sans', sans-serif" }}>Last updated: January 2026</p>
        </div>
      </section>

      <section className="bg-[var(--dark)]">
        <div className="max-w-3xl mx-auto px-6 py-20">
          <div className="flex flex-col gap-8 text-[var(--medium-gray)] leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            <div>
              <h2 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}>Information We Collect</h2>
              <p>When you use our contact form or booking system, we collect the information you voluntarily provide, including your name, email address, phone number, and preferred barber selection. We do not collect information automatically through cookies or tracking scripts beyond what is necessary for basic site functionality.</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}>How We Use Your Information</h2>
              <p>The information you submit is used solely for the purpose of scheduling appointments and responding to inquiries. We do not sell, trade, or share your personal information with third parties for marketing purposes.</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}>Data Storage</h2>
              <p>This website currently operates with a frontend-only contact form. Form submissions are not stored in a database at this time. If you book through a third-party service (such as Booksy), that platform&apos;s privacy policy applies to the data you provide there.</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}>Third-Party Services</h2>
              <p>This website embeds Google Maps to display our shop location. Google may collect usage data in accordance with their own privacy policy. Links to third-party booking platforms and social media (Instagram) are subject to those platforms&apos; privacy policies.</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}>Cookies</h2>
              <p>This website does not use cookies for tracking or advertising purposes. Basic cookies may be used by our hosting provider (Vercel) for essential site functionality.</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}>Contact Us</h2>
              <p>If you have questions about this privacy policy, contact us at <a href="mailto:info@thegroomroom.com" className="text-[var(--gold)] hover:text-[var(--gold-light)] transition-colors">info@thegroomroom.com</a> or call <a href="tel:+17735550321" className="text-[var(--gold)] hover:text-[var(--gold-light)] transition-colors">(773) 555-0321</a>.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
