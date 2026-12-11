import type { Metadata } from "next";
import Script from "next/script";
import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/share-component/navbar/navbar";
import Footer from "@/share-component/footer/footer";
import ScrollReveal from "@/share-component/scroll_reveal/scroll_reveal";
import WhatsAppButton from "@/share-component/whatsapp_button/whatsapp_button";
import { services, subjects } from "@/container/pages/pages_data";

const GTM_ID = "GTM-W9SX9Z3L";
const navServices = services.map((c) => ({ name: c.navName, url: `/${c.slug}/` }));
const navSubjects = subjects.map((s) => ({ name: s.navName, url: `/${s.slug}/` }));

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://classtakerservice.com'),
  title: "Class Taker Service",
  description: "Get expert assistance for your online courses, classes, and exams with Class Taker Service.",
  // Client ka Google Search Console verification code
  verification: {
    google: "NjsN1R8i6zRwFRZ1nji4enhGyduvbPwOAWKLT7UZ6xk",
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
      </body>
    </html>
  );
}