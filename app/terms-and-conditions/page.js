import Link from "next/link";

export const metadata = {
  title: "Terms & Conditions | Masaar 3 by Arada",
  description:
    "Terms & Conditions for Masaar 3 by Arada landing page, pricing indications, Sharjah registration, and illustrative renders.",
};

export default function TermsAndConditionsPage() {
  return (
    <main className="min-h-screen bg-[#07140F] text-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/15 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C49A5B] mb-2">
              Masaar 3 by Arada · Sharjah
            </p>
            <h1 className="font-[family-name:var(--font-masaar-display)] text-3xl sm:text-4xl font-semibold text-white">
              Terms &amp; Conditions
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
            <h2 className="text-lg font-semibold text-white mb-2">1. Informational Purpose Only</h2>
            <p>
              This website provides general project information and an enquiry service for Masaar 3 by Arada in Al Ruwaidat Suburb, Sharjah. Submitting an enquiry form does not constitute a property reservation, binding offer, or financial transaction.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-2">2. Pricing, Payment Plans &amp; Availability</h2>
            <p>
              Indicative prices (starting from AED 2M), 30/70 payment plans, unit sizes, plot configurations, and phase handover timelines depend on the specific property, release phase, and live developer inventory. Official pricing and contract terms are confirmed only at the time of booking with the developer.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-2">3. Sharjah Registration (SRERD) &amp; Buyer Eligibility</h2>
            <p>
              Property registration in Masaar 3 is governed by the Sharjah Real Estate Registration Department (SRERD) and applicable Emirate of Sharjah regulations. Ownership eligibility and registration fees vary depending on buyer nationality and property transaction structure.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-2">4. Illustrative Images (Artist&apos;s Impressions)</h2>
            <p>
              All architectural renders, masterplan visuals, amenities, landscaping, and interior photographs displayed on this website are Artist&apos;s Impressions presented for illustrative purposes only and may differ from final delivered specifications.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-2">5. Contact Information</h2>
            <p>
              For verified Masaar 3 inventory, SRERD fee calculations, or consultation requests, contact DNK Real Estate LLC at{" "}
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
            <Link href="/privacy-policy" className="hover:text-[#C49A5B]">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
