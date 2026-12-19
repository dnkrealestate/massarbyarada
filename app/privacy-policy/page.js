import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | Masaar 3 by Arada",
  description:
    "Privacy Policy for Masaar 3 by Arada property enquiries, lead registration, cookies, and analytics.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#07140F] text-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/15 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C49A5B] mb-2">
              Masaar 3 by Arada · Sharjah
            </p>
            <h1 className="font-[family-name:var(--font-masaar-display)] text-3xl sm:text-4xl font-semibold text-white">
              Privacy Policy
            </h1>
          </div>
          <Link
            href="/"
            className="rounded-full border border-white/25 hover:border-[#C49A5B] hover:text-[#C49A5B] px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors"
          >
            Back to Masaar 3
          </Link>
        </div>

        <div className="space-y-8 text-sm text-white/80 leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-white mb-2">1. Information We Collect</h2>
            <p>
              When you submit an enquiry form for Masaar 3 by Arada (for brochures, floor plans, pricing sheets, or private viewings), we collect your full name, phone number, email address, preferred unit type, buying purpose, and preferred contact method, along with campaign attribution parameters such as GCLID where applicable.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-2">2. How We Use Your Information</h2>
            <p>
              Your contact details are used solely to respond to your Masaar 3 property enquiry via phone, WhatsApp, or email, provide requested floor plans and availability updates, schedule viewing appointments in Sharjah, and deliver advisory assistance through DNK Real Estate LLC.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-2">3. Cookies, Analytics &amp; Advertising Tags</h2>
            <p>
              We use standard measurement and analytics tools (including Google Tag Manager, Google Analytics, Google Ads conversion tracking, Meta Pixel, Snapchat Pixel, and first-party session analytics) to evaluate website performance, prevent spam, and measure advertising effectiveness.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-2">4. Data Storage &amp; Confidentiality</h2>
            <p>
              We do not sell or rent your personal details to third parties. Lead submissions are stored securely in our advisory CRM solely to service your inquiry and follow-up requests.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-2">5. Your Rights &amp; Contact</h2>
            <p>
              You may request access, correction, or deletion of your personal data at any time by contacting us at{" "}
              <a href="mailto:info@dnkre.com" className="text-[#C49A5B] underline">
                info@dnkre.com
              </a>{" "}
              or{" "}
              <a href="tel:+971555769195" className="text-[#C49A5B] underline">
                +971 55 576 9195
              </a>
              .
            </p>
          </section>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-xs text-white/50">
          <span>&copy; {new Date().getFullYear()} DNK Real Estate LLC. All rights reserved.</span>
          <div className="flex gap-4">
            <Link href="/" className="hover:text-[#C49A5B]">
              Home
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-[#C49A5B]">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
