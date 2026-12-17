import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute:
      "Anxiety Therapy for Women | Jennifer Walker, LCSW | Atlanta, GA",
  },
  description:
    "Anxiety and burnout therapy for high-performing women in Atlanta, GA. Telehealth sessions across Georgia with Jennifer Walker, LCSW.",
  alternates: { canonical: "https://anxietytherapyforwomen.com" },
  openGraph: {
    siteName: SITE_NAME,
    title: "Anxiety Therapy for Women | Jennifer Walker, LCSW | Atlanta, GA",
    description:
      "Anxiety and burnout therapy for high-performing women in Atlanta, GA. Telehealth sessions across Georgia with Jennifer Walker, LCSW.",
    url: "https://anxietytherapyforwomen.com",
    type: "website",
    images: [
      {
        url: "/headshot.jpg",
        width: 800,
        height: 1000,
        alt: "Jennifer Walker, LCSW — anxiety and burnout therapist for women in Atlanta, Georgia",
      },
    ],
  },
  // Replaces the root layout's twitter block entirely, so card and images are repeated here.
  twitter: {
    card: "summary_large_image",
    description:
      "Anxiety and burnout therapy for high-performing women in Atlanta, GA. Telehealth sessions across Georgia with Jennifer Walker, LCSW.",
    images: ["/headshot.jpg"],
  },
};
import WhoIHelp from "@/components/sections/WhoIHelp";
import BurnoutQuizSection from "@/components/sections/BurnoutQuizSection";
import Credibility from "@/components/sections/Credibility";
import TherapyServices from "@/components/sections/TherapyServices";
import Programs from "@/components/sections/Programs";
import About from "@/components/sections/About";
import Resources from "@/components/sections/Resources";
import FAQ from "@/components/sections/FAQ";
import Blog from "@/components/sections/Blog";
import ClosingCTA from "@/components/sections/ClosingCTA";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-brand focus:text-cream focus:rounded-md"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <WhoIHelp />
        <BurnoutQuizSection />
        <Credibility />
        <TherapyServices />
        <Programs />
        <About />
        <Resources />
        <FAQ />
        <Blog />
        <ClosingCTA />
      </main>
      <Footer />
    </>
  );
}
