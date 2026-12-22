import type { Metadata } from "next";
import Script from "next/script";
import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/share-component/navbar/navbar";
import Footer from "@/share-component/footer/footer";
import ScrollReveal from "@/share-component/scroll_reveal/scroll_reveal";
import WhatsAppButton from "@/share-component/whatsapp_button/whatsapp_button";
import { services, subjects } from "@/container/pages/pages_data";

const GTM_ID = "GTM-KDZXMKZL";
const TAWK_SRC = "https://embed.tawk.to/6b1b71bea176bc43c45cf2aa/1k9hj8k3b";
const navServices = services.map((c) => ({ name: c.navName, url: `/${c.slug}/` }));
const navSubjects = subjects.map((s) => ({ name: s.navName, url: `/${s.slug}/` }));

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Class Taker Service",
  alternateName: "Class Taker Service",
  url: "https://www.classtakerservice.com/",
  logo: "https://www.classtakerservice.com/cts.png",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+12029886586",
    contactType: "customer service",
    areaServed: "US",
    availableLanguage: "en",
  },
  sameAs: [
    "https://www.facebook.com/classtakerservice",
    "https://www.instagram.com/classtakerservice/",
  ],
};

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.classtakerservice.com'),
  title: "Class Taker Service",
  description: "Get expert assistance for your online courses, classes, and exams with Class Taker Service.",
  icons: {
    icon: "/cts.png",
    shortcut: "/cts.png",
    apple: "/cts.png",
  },
  // Client ka Google Search Console verification code
  verification: {
    google: "tb5vCaaA-1QZa5waVrYw6cfZxxr6DFcmBxG1pAXtx0c",
  },
  alternates: {
    canonical: "/",
  },
  // TEMPORARY no-index: site is live for client review only. Set index/follow back to true after approval.
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-US">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </head>
      <body
        className={`${poppins.variable} antialiased`}
      >
        <Navbar services={navServices} subjects={navSubjects} />
        {children}
        <Footer />
        <WhatsAppButton />
        <ScrollReveal />
        <Script
          id="gtm-src"
          src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
          strategy="afterInteractive"
        />
        <Script id="gtm-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
        <Script id="tawk-to" strategy="lazyOnload">
          {`var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
(function(){
var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
s1.async=true;
s1.src='${TAWK_SRC}';
s1.charset='UTF-8';
s1.setAttribute('crossorigin','*');
s0.parentNode.insertBefore(s1,s0);
})();`}
        </Script>
      </body>
    </html>
  );
}