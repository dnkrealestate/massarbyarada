import Script from "next/script";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import PixelTracker from "./PixelTracker";
import PageViewTracker from "./components/PageViewTracker";
import GclidCapture from "./components/GclidCapture";
import { FAQ_ITEMS, IMAGES } from "./content";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-masaar-display",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-masaar-body",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.aradaproperties.ae";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Masaar 3 Sharjah | Arada Townhouses & Villas from AED 2M",
  description:
    "Discover Masaar 3 by Arada in Sharjah. Explore luxury townhouses and villas, payment plans, prices and availability. Request floor plans today.",
  keywords:
    "Masaar 3 Sharjah, Masaar 3 by Arada, Arada Sharjah properties, Masaar 3 townhouses, Masaar 3 villas, Masaar 3 payment plan 30/70, Al Ruwaidat Suburb Sharjah, Masaar 3 price AED 2M",
  openGraph: {
    title: "Masaar 3 Sharjah | Arada Townhouses & Villas from AED 2M",
    description:
      "Discover Masaar 3 by Arada in Sharjah. Explore luxury townhouses and villas, payment plans, prices and availability. Request floor plans today.",
    url: SITE_URL,
    siteName: "Masaar 3 by Arada",
    type: "website",
    images: [
      {
        url: IMAGES.heroDesktop,
        width: 1200,
        height: 630,
        alt: "Masaar 3 by Arada forested townhouse and villa community in Sharjah",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Masaar 3 Sharjah | Arada Townhouses & Villas from AED 2M",
    description:
      "Discover Masaar 3 by Arada in Sharjah. Explore luxury townhouses and villas, payment plans, prices and availability. Request floor plans today.",
    images: [IMAGES.heroDesktop],
  },
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const productSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Masaar 3 by Arada",
  description:
    "Master-planned forest residential community by Arada in Al Ruwaidat Suburb, Sharjah, featuring 3 and 4-bedroom townhouses and 4 and 5-bedroom villas starting from AED 2M.",
  url: SITE_URL,
  image: IMAGES.heroDesktop,
  brand: {
    "@type": "Organization",
    name: "Arada",
  },
  additionalProperty: [
    { "@type": "PropertyValue", name: "Unit Types", value: "3-4 BR Townhouses & 4-5 BR Villas" },
    { "@type": "PropertyValue", name: "Payment Plan", value: "30/70, 5% Down Payment" },
    { "@type": "PropertyValue", name: "Location", value: "Al Ruwaidat Suburb, Sharjah, UAE" },
  ],
  offers: {
    "@type": "Offer",
    price: "2000000",
    priceCurrency: "AED",
    availability: "https://schema.org/InStock",
    url: SITE_URL,
    seller: {
      "@type": "RealEstateAgent",
      name: "DNK Real Estate",
      url: "https://www.dnkre.com",
      telephone: "+971555769195",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Suite No: 603, Sama Building, Al Barsha 1",
        addressLocality: "Dubai",
        addressCountry: "AE",
      },
    },
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Google tag (gtag.js) - AW-16927541094 */}
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=AW-16927541094"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
              window.gtag('js', new Date());
              window.gtag('config', 'G-Q883FW1J89');
              window.gtag('config', 'AW-16927541094', { send_page_view: false });
              window.gtag('event', 'page_view', { send_to: 'AW-16927541094' });
              window.gtagSendEvent = function(url, eventName, params) {
                var navigated = false;
                var callback = function () {
                  if (navigated) return;
                  navigated = true;
                  if (typeof url === 'string') {
                    window.location = url;
                  }
                };
                var payload = Object.assign(
                  {
                    send_to: 'AW-16927541094',
                    event_callback: callback,
                    event_timeout: 2000
                  },
                  params || {}
                );
                window.gtag('event', eventName || 'page_view', payload);
                return false;
              };
            `,
          }}
        />
      </head>
      <body className={`antialiased ${cormorant.variable} ${jakarta.variable} font-[family-name:var(--font-masaar-body)]`}>
        {/* Google Tag Manager */}
        <Script id="gtm-tf2h2j8z" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-TF2H2J8Z');`}
        </Script>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-TF2H2J8Z"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-Q883FW1J89"
          strategy="afterInteractive"
        />

        {/* Meta Pixel Code */}
        <Script
          id="meta-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '702378121580941');
              fbq('track', 'PageView');
            `,
          }}
        />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=702378121580941&ev=PageView&noscript=1"
            alt="meta-pixel"
          />
        </noscript>

        {/* Snapchat Pixel */}
        <Script id="snapchat-pixel" strategy="afterInteractive">
          {`
            (function(e,t,n){
              if(e.snaptr)return;
              var a=e.snaptr=function(){
                a.handleRequest ? a.handleRequest.apply(a,arguments) : a.queue.push(arguments)
              };
              a.queue=[];
              var s='script';
              var r=t.createElement(s);
              r.async=!0;
              r.src=n;
              var u=t.getElementsByTagName(s)[0];
              u.parentNode.insertBefore(r,u);
            })(window,document,'https://sc-static.net/scevent.min.js');
            snaptr('init', 'd67e3280-a2aa-4a97-9a37-b861892b7198');
            snaptr('track', 'PAGE_VIEW');
          `}
        </Script>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />

        <PixelTracker />
        <PageViewTracker />
        <GclidCapture />
        {children}
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
