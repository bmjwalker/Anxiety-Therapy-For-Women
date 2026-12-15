import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import KitEmbedForm from "@/components/KitEmbedForm";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SITE_NAME } from "@/lib/site";

const PAGE_TITLE = "Fine, I'll Journal. | January Reset Waitlist";
const PAGE_DESCRIPTION =
  "Join the January Reset waitlist for Fine, I'll Journal., a 12-week guided journal from Jennifer Walker, LCSW, for high-performing women recovering from burnout.";
const PAGE_URL = "https://anxietytherapyforwomen.com/journal";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    siteName: SITE_NAME,
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    type: "website",
    images: [
      {
        url: "/images/fine-ill-journal-cover.png",
        width: 1253,
        height: 2000,
        alt: "Cover of Fine, I'll Journal. A 12-Week Guided Journal for High-Performing Women Who Hate Journaling, by Jennifer Walker, LCSW",
      },
    ],
  },
};

const serif = { fontFamily: "var(--font-cormorant), Georgia, serif" };

const phases = [
  {
    weeks: "Weeks 1–2",
    name: "Notice",
    description: "See the patterns keeping you in survival mode.",
    border: "border-t-brand",
  },
  {
    weeks: "Weeks 3–4",
    name: "Pause",
    description: "Create space between pressure and reaction.",
    border: "border-t-sage",
  },
  {
    weeks: "Weeks 5–7",
    name: "Release",
    description: "Let go of expectations that were never yours to carry.",
    border: "border-t-dusty",
  },
  {
    weeks: "Weeks 8–10",
    name: "Restore",
    description: "Rebuild energy with habits that fit your real life.",
    border: "border-t-moss",
  },
  {
    weeks: "Weeks 11–12",
    name: "Thrive",
    description: "Carry what you learned into the rest of the year.",
    border: "border-t-brand-dark",
  },
];

const waitlistPerks = [
  "First notice when the January Reset opens",
  "A weekly prompt from the journal while you wait",
  "A free printable weekly check-in page, sent to your inbox right away",
];

export default function JournalPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="bg-cream pt-28 pb-16 md:pb-20">
          <div className="section-container">
            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-12 items-center">
              <div className="max-w-2xl">
                <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium bg-mist-light text-brand border border-mist mb-6 tracking-widest uppercase">
                  A 12-week guided journal · January Reset
                </span>
                <h1
                  className="text-4xl md:text-6xl font-light text-dark mb-6 leading-tight"
                  style={serif}
                >
                  Stop running on empty.{" "}
                  <span className="italic text-brand">
                    Start the year paying attention to you.
                  </span>
                </h1>
                <p className="text-base md:text-lg text-dark/75 mb-8 leading-relaxed">
                  <em>Fine, I&rsquo;ll Journal.</em> is a 12-week guided journal for women who
                  keep showing up for everyone else while quietly running out of fuel. One short
                  page a day helps you notice what burnout is costing you and make small,
                  realistic changes.
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                  <a
                    href="#join"
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-brand text-cream text-base font-medium hover:bg-brand-dark transition-colors duration-200 shadow-md"
                  >
                    Save my spot for January
                    <ArrowRight size={16} />
                  </a>
                  <span className="text-sm text-dark/60">Free to join. No spam.</span>
                </div>
              </div>
              <div className="flex justify-center md:justify-end">
                <Image
                  src="/images/fine-ill-journal-cover.png"
                  alt="Cover of Fine, I'll Journal. A 12-Week Guided Journal for High-Performing Women Who Hate Journaling, by Jennifer Walker, LCSW"
                  width={340}
                  height={543}
                  priority
                  className="w-[260px] md:w-[340px] h-auto rounded-md shadow-[0_20px_45px_-15px_rgba(42,52,54,0.35)]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Twelve weeks, five phases */}
        <section className="bg-white section-padding">
          <div className="section-container">
            <div className="max-w-2xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-light text-dark mb-4" style={serif}>
                Twelve weeks, <span className="italic text-brand">five phases</span>
              </h2>
              <p className="text-base md:text-lg text-dark/75 leading-relaxed">
                Recovery from burnout doesn&rsquo;t happen in one weekend. The journal moves at a
                pace you can actually keep.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-5">
              {phases.map(({ weeks, name, description, border }) => (
                <div
                  key={name}
                  className={`w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(20%-1rem)] p-6 rounded-2xl bg-cream border-t-4 ${border}`}
                >
                  <span className="block text-xs font-medium tracking-widest uppercase text-dusty-dark mb-2">
                    {weeks}
                  </span>
                  <h3 className="text-2xl font-medium text-dark mb-2" style={serif}>
                    {name}
                  </h3>
                  <p className="text-sm text-dark/75 leading-relaxed">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Waitlist perks + author */}
        <section className="bg-cream section-padding">
          <div className="section-container">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
              <div>
                <h2 className="text-3xl md:text-4xl font-light text-dark mb-6" style={serif}>
                  What the waitlist <span className="italic text-brand">gets you</span>
                </h2>
                <ul className="flex flex-col gap-4">
                  {waitlistPerks.map((perk) => (
                    <li key={perk} className="flex items-start gap-3">
                      <CheckCircle2 size={20} className="text-brand shrink-0 mt-0.5" />
                      <span className="text-base text-dark/80">{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl font-light text-dark mb-6" style={serif}>
                  Written by <span className="italic text-brand">a therapist</span>
                </h2>
                <p className="text-base text-dark/80 leading-relaxed">
                  I&rsquo;m Jennifer Walker, LCSW. Since 2016 I&rsquo;ve worked with
                  high-achieving women who look fine on the outside and feel depleted underneath.
                  This journal brings the questions I ask in session to the page, so you can do
                  this work on your own time.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Signup */}
        <section
          id="join"
          className="scroll-mt-24 section-padding"
          style={{ backgroundColor: "#57686B" }}
        >
          <div className="section-container">
            <div className="max-w-2xl mx-auto text-center mb-10">
              <h2 className="text-4xl md:text-5xl font-light text-white mb-5" style={serif}>
                Join the January Reset waitlist
              </h2>
              <p className="text-base leading-relaxed text-white/85">
                Leave your name and email. Your free printable check-in page arrives right away,
                and you&rsquo;ll hear from me before the reset opens.
              </p>
            </div>
            <div className="mx-auto w-full max-w-[480px] bg-cream rounded-2xl p-6 md:p-10 shadow-lg">
              <KitEmbedForm
                dataUid="2769561dec"
                src="https://fabulous-teacher-7023.kit.com/2769561dec/index.js"
              />
            </div>
            <p className="max-w-xl mx-auto mt-8 text-center text-xs leading-relaxed text-white/70">
              This journal is a self-guided resource, not therapy or a substitute for mental
              health care.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
