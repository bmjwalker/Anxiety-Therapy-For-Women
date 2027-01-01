import type { Metadata } from "next";
import type { ReactNode } from "react";
import { BOOKING_URL } from "@/lib/booking";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SITE_NAME } from "@/lib/site";

const PAGE_TITLE =
  "Anxiety Therapist in Atlanta, GA | Online Therapy for Women";
const PAGE_DESCRIPTION =
  "Online anxiety therapy for high-performing women in Atlanta, GA. Secure video sessions across Georgia and Florida with Jennifer Walker, LCSW.";
const PAGE_URL = "https://anxietytherapyforwomen.com/anxiety-therapy-atlanta";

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

const headingFont = { fontFamily: "var(--font-cormorant), Georgia, serif" };

const inlineLinkClass =
  "font-medium text-brand underline underline-offset-2 hover:text-brand-dark transition-colors";

const familiarSigns = [
  "Replaying a conversation at 2 a.m. and rewriting what you should have said",
  "Over-preparing for everything because “good enough” never feels safe",
  "Saying yes when you mean no, then resenting how stretched you are",
  "Feeling calm only when your to-do list is finished, and it never is",
  "Being praised for being reliable while feeling close to empty",
  "Not being able to rest without guilt",
];

const focusAreas = [
  { lead: "Understanding your patterns.", rest: "Where your anxiety comes from and what keeps it going" },
  { lead: "Perfectionism and people-pleasing.", rest: "Loosening the rules that keep you overworking and overgiving" },
  { lead: "Boundaries.", rest: "Saying no without guilt and protecting your time and energy" },
  { lead: "Calming your nervous system.", rest: "Practical tools you can use between meetings, not just in session" },
  { lead: "Self-compassion.", rest: "Learning to give yourself the grace you give everyone else" },
];

const faqs: { question: string; answer: ReactNode }[] = [
  {
    question: "Do you offer in-person sessions in Atlanta?",
    answer:
      "No. All sessions are online by secure video. Many clients find this makes therapy easier to keep up with, especially with demanding schedules.",
  },
  {
    question: "Do you take insurance?",
    answer: (
      <>
        Visit the{" "}
        <a href="/rates-insurance" className={inlineLinkClass}>
          Rates &amp; Insurance
        </a>{" "}
        page for current fees, accepted plans, and how to request a superbill for out-of-network
        reimbursement.
      </>
    ),
  },
  {
    question: "I live in Florida. Can I work with you?",
    answer:
      "Yes. I’m licensed in both Georgia and Florida, and I can see clients who are physically located in either state during sessions.",
  },
  {
    question: "How do I know if therapy is right for me?",
    answer:
      "If anxiety is affecting your sleep, your relationships, or your ability to enjoy what you’ve worked hard to build, it’s worth a conversation. I offer a free 15-minute consultation, a low-pressure way to ask questions and see if we’re a good fit.",
  },
];

export default function AnxietyTherapyAtlantaPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="min-h-[60vh] flex items-center bg-cream pt-24 pb-16">
          <div className="section-container">
            <div className="max-w-3xl">
              <span className="block text-xs tracking-widest uppercase font-medium text-dusty mb-6">
                Online Therapy for Women Across Georgia and Florida
              </span>
              <h1
                className="text-5xl md:text-6xl font-light text-dark mb-6 leading-tight"
                style={headingFont}
              >
                Anxiety Therapy for Women{" "}
                <span className="italic text-brand">in Atlanta, GA</span>
              </h1>
              <p className="text-base md:text-lg text-dark/70 mb-10 max-w-2xl leading-relaxed">
                From the outside, you look like you have it handled. On the inside, your mind
                won&rsquo;t stop running. Therapy can help you understand why, and change it in ways
                that last.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-brand text-cream text-base font-medium hover:bg-brand-dark transition-colors duration-200 shadow-md"
                >
                  Book a Free 15-Minute Consultation
                  <ArrowRight size={16} />
                </a>
                <a
                  href="/survival-role-quiz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border-2 border-[#C4897B] text-base font-medium transition-colors duration-200"
                  style={{ backgroundColor: "#FFFFFF", color: "#57686B" }}
                >
                  Take the 2-Minute Survival Role Quiz
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Does this sound familiar? */}
        <section className="bg-white section-padding">
          <div className="section-container">
            <div className="max-w-3xl mx-auto">
              <h2
                className="text-3xl md:text-4xl font-light text-dark mb-4"
                style={headingFont}
              >
                Does this sound <span className="italic text-brand">familiar?</span>
              </h2>
              <p className="text-base text-dark/70 mb-10 leading-relaxed">
                High-functioning anxiety rarely looks like panic. More often, it looks like:
              </p>
              <div className="flex flex-col gap-4 mb-10">
                {familiarSigns.map((sign) => (
                  <div key={sign} className="flex items-start gap-3">
                    <CheckCircle2 size={20} className="text-dusty shrink-0 mt-0.5" />
                    <p className="text-base text-dark/80">{sign}</p>
                  </div>
                ))}
              </div>
              <p className="text-base text-dark/70 leading-relaxed italic">
                If you recognized yourself in more than one of these, you&rsquo;re not weak or
                ungrateful. You&rsquo;re likely running on a pattern that once helped you succeed
                and is now costing you more than it gives back.
              </p>
            </div>
          </div>
        </section>

        {/* Why high-performing women get stuck in anxiety */}
        <section className="bg-cream section-padding">
          <div className="section-container">
            <div className="max-w-3xl mx-auto">
              <h2
                className="text-3xl md:text-4xl font-light text-dark mb-6"
                style={headingFont}
              >
                Why high-performing women{" "}
                <span className="italic text-brand">get stuck in anxiety</span>
              </h2>
              <p className="text-base text-dark/70 mb-6 leading-relaxed">
                For many ambitious women, anxiety started as a tool. Staying alert, anticipating
                problems, and working harder than everyone else helped you get where you are. Your
                nervous system learned that constant vigilance keeps you safe.
              </p>
              <p className="text-base text-dark/70 mb-8 leading-relaxed">
                The problem is that your body can&rsquo;t tell the difference between a real threat
                and a full inbox. When you live in{" "}
                <a href="/burnout-anxiety-therapy" className={inlineLinkClass}>
                  survival mode
                </a>{" "}
                long enough,{" "}
                <a href="/blog/why-high-performing-women-overthink" className={inlineLinkClass}>
                  overthinking
                </a>
                , perfectionism, and{" "}
                <a href="/blog/why-high-performing-women-people-please" className={inlineLinkClass}>
                  people-pleasing
                </a>{" "}
                stop feeling like choices. They feel like who you are.
              </p>
              <div className="p-6 rounded-2xl bg-white border border-cream-dark">
                <p
                  className="text-xl md:text-2xl italic text-dark/80 leading-relaxed"
                  style={headingFont}
                >
                  They aren&rsquo;t. They&rsquo;re learned patterns, and learned patterns can change.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How we work together */}
        <section className="bg-white section-padding">
          <div className="section-container">
            <div className="max-w-3xl mx-auto">
              <h2
                className="text-3xl md:text-4xl font-light text-dark mb-6"
                style={headingFont}
              >
                How we work <span className="italic text-brand">together</span>
              </h2>
              <p className="text-base text-dark/70 mb-6 leading-relaxed">
                I&rsquo;m a direct therapist. I won&rsquo;t just nod and listen. I&rsquo;ll ask
                questions, notice patterns, and gently push back when your inner critic is doing
                the talking.
              </p>
              <p className="text-base text-dark/70 mb-6 leading-relaxed">
                In our work, we focus on:
              </p>
              <div className="flex flex-col gap-4 mb-10">
                {focusAreas.map(({ lead, rest }) => (
                  <div key={lead} className="flex items-start gap-3">
                    <CheckCircle2 size={20} className="text-brand shrink-0 mt-0.5" />
                    <p className="text-base text-dark/80">
                      <strong className="font-semibold text-dark">{lead}</strong> {rest}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-base text-dark/70 leading-relaxed">
                I draw from evidence-based approaches, including Cognitive Behavioral Therapy
                (CBT), Dialectical Behavior Therapy (DBT) skills, Solution-Focused Brief Therapy
                (SFBT), and trauma-informed care, and I adapt them to you.
              </p>
            </div>
          </div>
        </section>

        {/* Online therapy from anywhere in metro Atlanta */}
        <section className="bg-sage-muted section-padding">
          <div className="section-container">
            <div className="max-w-3xl mx-auto">
              <h2
                className="text-3xl md:text-4xl font-light text-dark mb-6 text-balance"
                style={headingFont}
              >
                Online therapy from anywhere{" "}
                <span className="italic text-brand">in metro Atlanta</span>
              </h2>
              <p className="text-base text-dark/70 mb-6 leading-relaxed">
                All sessions take place by secure video, so there&rsquo;s no traffic, no commute,
                and no waiting room. You can meet from your home office, your parked car, or
                anywhere private.
              </p>
              <p className="text-base text-dark/70 leading-relaxed">
                I work with women throughout metro Atlanta, including Buckhead, Midtown, West
                Midtown, Grant Park, East Atlanta Village, Decatur, Sandy Springs, Alpharetta,
                Roswell, Marietta, and Peachtree City, and with women anywhere in Georgia and
                Florida.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white section-padding">
          <div className="section-container">
            <div className="max-w-3xl mx-auto">
              <h2
                className="text-3xl md:text-4xl font-light text-dark mb-10"
                style={headingFont}
              >
                Frequently asked <span className="italic text-brand">questions</span>
              </h2>
              <div>
                {faqs.map(({ question, answer }, i) => (
                  <div
                    key={question}
                    className="py-6"
                    style={i > 0 ? { borderTop: "1px solid #CAAF99" } : undefined}
                  >
                    <h3
                      className="text-xl md:text-2xl font-medium text-dark mb-3"
                      style={headingFont}
                    >
                      {question}
                    </h3>
                    <p className="text-base text-dark/70 leading-relaxed">{answer}</p>
                  </div>
                ))}
              </div>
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
              You don&rsquo;t have to keep{" "}
              <span className="italic" style={{ color: "#CAAF99" }}>running on empty.</span>
            </h2>
            <p className="text-base mb-10 leading-relaxed" style={{ color: "rgba(242,241,235,0.75)" }}>
              You&rsquo;ve spent years being the one everyone counts on. Therapy is a place where
              you get to set that down, understand what&rsquo;s driving your anxiety, and build a
              way of living that doesn&rsquo;t require constant vigilance.
            </p>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-base font-medium transition-colors duration-200"
              style={{ backgroundColor: "#CAAF99", color: "#57686B" }}
            >
              Book a Free 15-Minute Consultation
              <ArrowRight size={16} />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
