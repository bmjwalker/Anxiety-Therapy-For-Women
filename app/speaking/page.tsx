import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SITE_NAME } from "@/lib/site";

const PAGE_TITLE =
  "Speaker on Burnout & Anxiety in High-Performing Women | Jennifer Walker, LCSW";
const PAGE_DESCRIPTION =
  "Jennifer Walker, LCSW, speaks to organizations, conferences, and universities about burnout, anxiety, and what high-performing women need to lead without running on empty.";
const PAGE_URL = "https://anxietytherapyforwomen.com/speaking";

export const metadata: Metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    siteName: SITE_NAME,
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    type: "website",
    images: [
      { url: "/headshot.jpg", width: 800, height: 1000, alt: "Jennifer Walker, LCSW — anxiety and burnout therapist for women in Atlanta, Georgia" },
    ],
  },
  // Replaces the root layout's twitter block entirely, so card and images are repeated here.
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ["/headshot.jpg"],
  },
};

const SPEAKING_INQUIRY_URL =
  "mailto:jennifer@anxietytherapyforwomen.com?subject=Speaking%20Inquiry";

const headingFont = { fontFamily: "var(--font-cormorant), Georgia, serif" };

const topics = [
  {
    title: "Wired for Survival, Expected to Lead",
    body: "Many high-achieving women learned to succeed in survival mode: staying alert, over-preparing, and holding everything together. This talk explains how those patterns form, why they eventually stop working, and how leaders can move from constant vigilance to sustainable leadership.",
  },
  {
    title: "Burnout and Toxic Work Environments",
    body: "Burnout isn’t a personal failure or a self-care problem. This talk looks at the workplace conditions that drive burnout, how to recognize it in yourself and your team, and what organizations and individuals can realistically change.",
  },
  {
    title: "Fight, Flight, Freeze, and Fawn: What Stress Does to the Body",
    body: "Stress lives in the body, not just the mind. This talk walks through the nervous system’s stress responses, including people-pleasing as a survival strategy, and offers practical, body-based tools for calming the system during a demanding day.",
  },
];

const formats = [
  { label: "Formats:", text: "keynotes, workshops, panels, and trainings" },
  { label: "Delivery:", text: "in person or virtual; available to travel" },
  {
    label: "Audiences:",
    text: "professional associations, HR and leadership teams, women’s leadership events, universities, and conferences",
  },
];

// Cleaned copies (box and margins removed, trimmed to the logo) live in /speaking/clean/.
// The original files in /speaking/ are kept unchanged.
// Most logos share one height. `size` overrides that for a logo too wide to sit at full height.
const LOGO_SIZE = "h-12 md:h-16 w-auto";
const logos: { file: string; name: string; width: number; height: number; size?: string }[] = [
  { file: "national-dropout-prevention-center.png", name: "National Dropout Prevention Center", width: 251, height: 105 },
  // Capped to the National Dropout Prevention Center logo's width at the shared height (115px / 153px).
  { file: "gpb-pbs.png", name: "Georgia Public Broadcasting (GPB) and PBS", width: 354, height: 84, size: "w-[115px] md:w-[153px] h-auto" },
  { file: "sswag.png", name: "School Social Workers Association of Georgia", width: 477, height: 264 },
  { file: "houston-county-georgia.png", name: "Houston County, Georgia", width: 240, height: 240 },
  { file: "university-of-georgia.png", name: "University of Georgia", width: 233, height: 179 },
  { file: "fort-valley-state-university.png", name: "Fort Valley State University", width: 242, height: 251 },
  { file: "georgia-state-university.png", name: "Georgia State University", width: 264, height: 264 },
  { file: "stephens-county-schools.png", name: "Stephens County Schools", width: 219, height: 220 },
  { file: "houston-county-school-district.png", name: "Houston County School District", width: 243, height: 264 },
  { file: "feed-the-city.png", name: "Feed the City", width: 198, height: 243 },
  { file: "affirming-our-identities.png", name: "Affirming Our Identities", width: 194, height: 214 },
];

export default function SpeakingPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="min-h-[60vh] flex items-center bg-cream pt-24 pb-16">
          <div className="section-container">
            <div className="max-w-3xl">
              <span className="block text-xs tracking-widest uppercase font-medium text-dusty mb-6">
                Speaking &amp; Workshops
              </span>
              <h1
                className="text-5xl md:text-6xl font-light text-dark mb-6 leading-tight"
                style={headingFont}
              >
                Jennifer Walker, LCSW,{" "}
                <span className="italic text-brand">Speaker on Burnout and Anxiety</span>
              </h1>
              <p className="text-base md:text-lg text-dark/70 mb-10 max-w-2xl leading-relaxed">
                High-performing women are often the ones holding everything together, and the
                last to admit they&rsquo;re running on empty. I help organizations understand
                what chronic stress does to the people they depend on, and what actually helps.
              </p>
              <a
                href={SPEAKING_INQUIRY_URL}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-brand text-cream text-base font-medium hover:bg-brand-dark transition-colors duration-200 shadow-md"
              >
                Invite Jennifer to Speak
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </section>

        {/* About Jennifer */}
        <section className="bg-white section-padding">
          <div className="section-container">
            <div className="max-w-3xl mx-auto">
              <h2
                className="text-3xl md:text-4xl font-light text-dark mb-6"
                style={headingFont}
              >
                About <span className="italic text-brand">Jennifer</span>
              </h2>
              <p className="text-base text-dark/70 mb-6 leading-relaxed">
                Jennifer Walker is a licensed clinical social worker and the founder of Anxiety
                Therapy for Women in Atlanta, GA, where she works with ambitious professional women
                navigating anxiety, burnout, and perfectionism. She also serves as a university
                lecturer and Director of Field Education in social work.
              </p>
              <p className="text-base text-dark/70 mb-6 leading-relaxed">
                Earlier in her career, Jennifer created Project Reconnect, a truancy diversion
                program adopted by local juvenile and magistrate courts. The program was recognized
                in the National Dropout Prevention Center&rsquo;s Model Programs Database and
                selected by the National Center for School Engagement as one of its &ldquo;21 Ways
                to Engage Students in School.&rdquo; She is the author of{" "}
                <em>Fine, I&rsquo;ll Journal.</em>, a 12-week guided journal for women recovering
                from burnout.
              </p>
              <p className="text-base text-dark/70 leading-relaxed">
                Audiences describe her style as direct, practical, and warm. She doesn&rsquo;t do
                hype. She explains the &ldquo;why&rdquo; behind stress and burnout so people leave
                with language for what they&rsquo;re experiencing and tools they can use right
                away.
              </p>
            </div>
          </div>
        </section>

        {/* Speaking topics */}
        <section className="bg-cream section-padding">
          <div className="section-container">
            <div className="max-w-5xl mx-auto">
              <h2
                className="text-3xl md:text-4xl font-light text-dark mb-10 text-center"
                style={headingFont}
              >
                Speaking <span className="italic text-brand">topics</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {topics.map(({ title, body }) => (
                  <div key={title} className="p-6 rounded-2xl bg-white border border-cream-dark">
                    <h3
                      className="text-xl font-medium text-dark mb-3"
                      style={headingFont}
                    >
                      {title}
                    </h3>
                    <p className="text-sm text-dark/70 leading-relaxed">{body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Formats and audiences */}
        <section className="bg-white section-padding">
          <div className="section-container">
            <div className="max-w-3xl mx-auto">
              <h2
                className="text-3xl md:text-4xl font-light text-dark mb-10"
                style={headingFont}
              >
                Formats and <span className="italic text-brand">audiences</span>
              </h2>
              <div className="flex flex-col gap-4 mb-10">
                {formats.map(({ label, text }) => (
                  <div key={label} className="flex items-start gap-3">
                    <CheckCircle2 size={20} className="text-brand shrink-0 mt-0.5" />
                    <p className="text-base text-dark/80">
                      <strong className="font-semibold text-dark">{label}</strong> {text}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-base text-dark/70 leading-relaxed">
                Each talk can be tailored to your audience, time frame, and goals.
              </p>
            </div>
          </div>
        </section>

        {/* Where I've Spoken */}
        <section className="bg-cream section-padding">
          <div className="section-container">
            <div className="max-w-5xl mx-auto">
              <h2
                className="text-3xl md:text-4xl font-light text-dark mb-12 text-center"
                style={headingFont}
              >
                Where I&rsquo;ve <span className="italic text-brand">Spoken</span>
              </h2>
              <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-10 md:gap-x-12 mb-12">
                {logos.map((logo) => (
                  <li key={logo.file} className="flex items-center">
                    <Image
                      src={`/speaking/clean/${logo.file}`}
                      alt={`${logo.name} logo`}
                      width={logo.width}
                      height={logo.height}
                      className={`${logo.size ?? LOGO_SIZE} grayscale opacity-70 mix-blend-multiply`}
                    />
                  </li>
                ))}
              </ul>
              <p className="text-base text-dark/70 leading-relaxed max-w-3xl mx-auto text-center">
                From national dropout prevention conferences and a PBS panel to university
                classrooms and community organizations, Jennifer has spoken to audiences of
                educators, clinicians, students, and community leaders across Georgia and beyond.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding" style={{ backgroundColor: "#57686B" }}>
          <div className="section-container text-center max-w-2xl mx-auto">
            <h2
              className="text-4xl md:text-5xl font-light text-cream mb-5"
              style={headingFont}
            >
              Bring this conversation{" "}
              <span className="italic" style={{ color: "#CAAF99" }}>to your organization.</span>
            </h2>
            <p className="text-base mb-10 leading-relaxed" style={{ color: "rgba(242,241,235,0.75)" }}>
              Send a few details about your event, including the date, audience, format, and topic
              you have in mind, and Jennifer will follow up to talk through the fit.
            </p>
            <a
              href={SPEAKING_INQUIRY_URL}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-base font-medium transition-colors duration-200"
              style={{ backgroundColor: "#CAAF99", color: "#57686B" }}
            >
              Invite Jennifer to Speak
              <ArrowRight size={16} />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
