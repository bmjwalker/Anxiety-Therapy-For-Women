import type { Metadata } from "next";
import type { ReactNode } from "react";
import { BOOKING_URL } from "@/lib/booking";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { SITE_NAME } from "@/lib/site";
import BlogPostingSchema from "@/components/BlogPostingSchema";

const description =
  "Journaling and meditation can’t outpace an impossible load. A therapist explains why burnout is a load problem and what has to change first.";

export const metadata: Metadata = {
  title: {
    absolute:
      "Why Self-Care Isn’t Fixing Your Burnout | Jennifer Walker, LCSW",
  },
  description,
  alternates: {
    canonical:
      "https://anxietytherapyforwomen.com/blog/why-self-care-isnt-fixing-your-burnout",
  },
  openGraph: {
    siteName: SITE_NAME,
    title:
      "Why Self-Care Isn’t Fixing Your Burnout (And What Has to Come First) | Jennifer Walker, LCSW",
    description,
    url: "https://anxietytherapyforwomen.com/blog/why-self-care-isnt-fixing-your-burnout",
    type: "article",
    images: [
      { url: "/headshot.jpg", width: 800, height: 1000, alt: "Jennifer Walker, LCSW" },
    ],
  },
};

// "Put Something Down" companion song (https://youtu.be/Z5PMIBy1zr0)
const YOUTUBE_VIDEO_ID = "Z5PMIBy1zr0";

const headingFont = { fontFamily: "var(--font-cormorant), Georgia, serif" };
const h2ClassName = "text-2xl md:text-3xl font-normal text-dark mt-6 mb-1";
const linkClassName =
  "text-brand underline underline-offset-2 hover:text-brand-dark transition-colors";

function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className="flex flex-col gap-2 pl-1">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-dusty shrink-0 mt-2" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Steps({ items }: { items: ReactNode[] }) {
  return (
    <ol className="flex flex-col gap-3 pl-1">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3">
          <span className="shrink-0 w-6 h-6 rounded-full bg-mist-light border border-mist text-brand text-xs font-medium flex items-center justify-center mt-0.5">
            {i + 1}
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}

const relatedReading = [
  {
    title: "The Real Reason You’re Exhausted: It’s Not the Chores",
    href: "/blog/the-real-reason-youre-exhausted-its-not-the-chores",
  },
  {
    title:
      "The Science of Burnout: What the Research Actually Says (And Why You’re Not Just “Tired”)",
    href: "/blog/the-science-of-burnout-what-the-research-actually-says-and-why-youre-not-just-tired",
  },
  {
    title: "Finding Safety Within: Navigating Anxiety and Burnout in the Digital Self-Help Age",
    href: "/blog/archive/finding-safety-within-navigating-anxiety-and-burnout-in-the-digital-self-help-age",
  },
];

const sources = [
  {
    label: "Gallup, State of the Global Workplace 2026",
    href: "https://www.gallup.com/workplace/697904/state-of-global-workplace.aspx",
  },
  {
    label: "Gallup, United States country data",
    href: "https://www.gallup.com/workplace/704063/state-global-workplace-united-states-country-level-data.aspx",
  },
  {
    label: "World Health Organization, Mental health at work",
    href: "https://who.int/news-room/fact-sheets/detail/mental-health-at-work",
  },
  {
    label: "WHO and ILO joint release on mental health at work",
    href: "https://www.ilo.org/global/about-the-ilo/newsroom/news/WCMS_856821/lang--en/index.htm",
  },
];

export default function WhySelfCareIsntFixingYourBurnoutPost() {
  return (
    <>
      <BlogPostingSchema
        slug="why-self-care-isnt-fixing-your-burnout"
        headline={"Why Self-Care Isn’t Fixing Your Burnout (And What Has to Come First)"}
        description={description}
        datePublished="2026-12-12"
      />
      <Header />
      <main>
        {/* Hero */}
        <section className="bg-cream pt-24 pb-12">
          <div className="section-container max-w-3xl">
            <a
              href="/blog"
              className="flex w-fit items-center gap-1.5 text-sm text-brand font-medium mb-3 hover:text-brand-dark transition-colors"
            >
              ← Back to Blog
            </a>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-mist-light text-brand border border-mist mb-5">
              Anxiety &amp; Burnout
            </span>
            <h1
              className="text-4xl md:text-5xl font-normal text-dark mb-2 leading-tight"
              style={headingFont}
            >
              Why Self-Care Isn’t Fixing Your Burnout
            </h1>
            <p
              className="text-lg md:text-2xl italic leading-snug mb-5"
              style={{ ...headingFont, color: "#4A7C7E" }}
            >
              And what has to come first
            </p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-dark/65">
              <div className="flex items-center gap-1.5">
                <Calendar size={14} />
                December 12, 2026
              </div>
              <div className="flex items-center gap-1.5">
                <Clock size={14} />
                6 min read
              </div>
              <span>By Jennifer Walker, LCSW</span>
            </div>
          </div>
        </section>

        {/* Article */}
        <section className="bg-white py-12 md:py-16">
          <div className="section-container max-w-3xl">
            <div className="flex flex-col gap-5 text-base text-dark/75 leading-relaxed">
              <p>
                You downloaded the meditation app. You bought the journal. You tried the breathing exercise
                your coworker swears by, and you went to bed early for a week.
              </p>
              <p>You’re still exhausted.</p>
              <p>
                For many of the high-achieving women I work with, the next thought comes quickly and quietly:{" "}
                <em>I must be doing this wrong.</em> Maybe you’re not disciplined enough. Maybe you’re not
                resilient enough. Maybe everyone else handles this better.
              </p>
              <p>
                I want to offer a different explanation. Your coping strategies may not be failing. They may
                be aimed at the wrong problem.
              </p>

              <h2 className={h2ClassName} style={headingFont}>
                What the numbers show
              </h2>
              <p>
                Burnout isn’t a private failure. Gallup’s <em>State of the Global Workplace 2026</em> report
                didn’t ask women how stressed they feel in general. It asked about a single ordinary day, the
                day before the survey.
              </p>
              <p>
                Of the women surveyed, 43% said they’d felt a lot of stress for much of that day, compared
                with 39% of men. That isn’t one bad week. That’s an ordinary Tuesday.
              </p>
              <p>
                In the United States, half of all employees said the same. Managers reported more stress than
                the people they lead.
              </p>
              <p>
                The World Health Organization estimates that depression and anxiety cost the global economy
                about US$1 trillion a year in lost productivity. WHO’s own guidelines point to workplace risks
                like heavy workloads, not only to how individuals cope.
              </p>
              <p>
                These aren’t the numbers of a few people who forgot to meditate. They describe what happens
                when the demands on people outgrow the time and support they have.
              </p>

              <h2 className={h2ClassName} style={headingFont}>
                A load problem treated like a capacity problem
              </h2>
              <p>
                Here’s a frame I use with clients. Most stress has two sides: the{" "}
                <strong className="font-semibold text-dark">load</strong> you carry and your{" "}
                <strong className="font-semibold text-dark">capacity</strong> to carry it.
              </p>
              <p>
                Journaling, breathing exercises, meditation, and sleep routines build capacity. They help your
                nervous system recover and help you think more clearly. That matters.
              </p>
              <p>
                But burnout often comes from load: workload, job insecurity, caregiving, and the running list
                in your head of everything that will fall apart if you stop. When the load keeps growing,
                building capacity only lets you carry more for a while. Think of a backpack someone keeps
                adding bricks to. Better posture helps, until it doesn’t.
              </p>

              <h2 className={h2ClassName} style={headingFont}>
                Why the order matters
              </h2>
              <p>
                This is the pattern I see most often. A woman comes in burned out and asks for better coping
                skills. Those skills can help. But she’s so overloaded that there’s no room to use them. The
                journal sits unopened. The five-minute breathing break becomes one more thing she feels she’s
                failing at.
              </p>
              <p>
                So the work often has to start somewhere less comfortable: looking at what she’s doing, and
                what she can stop doing. The coping tools come once there’s some space to use them. Load
                first, tools second. When you’re this depleted, being told to journal, breathe, or meditate
                can land as one more assignment you’re already behind on.
              </p>
              <p>That shift usually brings up two objections. Both deserve a real answer.</p>

              <h2 className={h2ClassName} style={headingFont}>
                “I don’t have time”
              </h2>
              <p>
                You’re right. You probably don’t, and that’s the point. When there’s no time, the answer isn’t
                to squeeze a new habit into a full day. It’s to look at what’s filling the day.
              </p>
              <p>
                High-achieving women often hold tasks that were never formally assigned to them. You noticed a
                gap, filled it once, and now it’s yours. Over years, those quiet additions become a schedule
                no one could sustain. “I don’t have time” is often accurate information about your load, not
                a personal shortcoming.
              </p>

              <h2 className={h2ClassName} style={headingFont}>
                “I ask, and nobody does it”
              </h2>
              <p>
                This one usually carries frustration and some resentment, and both make sense. Asking for help
                and getting nothing back is exhausting.
              </p>
              <p>
                It helps to look at what happens after the ask. Sometimes the task gets done, but not your
                way, so you redo it. Sometimes no one follows through, so you step in before it falls apart.
                Either way, everyone around you learns the same lesson: if it matters, you’ll handle it.
              </p>
              <p>
                A real handoff means the task gets a new owner, along with their timing and their standards.
                Sometimes it means letting something go undone long enough for someone else to notice.
                That’s uncomfortable, especially if being the reliable one has become part of who you are.
                But as long as you’re the backup for everything, nothing has really moved.
              </p>

              <h2 className={h2ClassName} style={headingFont}>
                Why you keep picking it back up
              </h2>
              <p>
                If stopping were simple, you would have done it already. So it’s worth asking why you keep
                doing all of it.
              </p>
              <p>For many high-achieving women, the reasons run deeper than habit:</p>
              <Bullets
                items={[
                  <>
                    <strong className="font-semibold text-dark">Being useful feels like being worthy.</strong>{" "}
                    If your value has long been tied to what you produce or handle, setting something down
                    can feel like losing part of yourself.
                  </>,
                  <>
                    <strong className="font-semibold text-dark">
                      Holding it feels safer than watching it fall.
                    </strong>{" "}
                    Control eases anxiety in the short term, even when it costs you in the long term.
                  </>,
                  <>
                    <strong className="font-semibold text-dark">Guilt.</strong> Saying no, or letting someone
                    else struggle with a task, can feel selfish, even when it isn’t.
                  </>,
                  <>
                    <strong className="font-semibold text-dark">An old role.</strong> Many women learned early
                    to be the responsible one, the oldest daughter, the one who keeps things running. That
                    role often follows you into adulthood and into work.
                  </>,
                  <>
                    <strong className="font-semibold text-dark">Fear of conflict or judgment.</strong> Doing it
                    yourself can feel easier than the conversation it would take to hand it off.
                  </>,
                ]}
              />
              <p>
                None of these is a character flaw. Each one made sense at some point, and many of them helped
                you succeed. But if you don’t understand why you keep picking things back up, you’ll likely
                put them down and take them back within a week. That’s the part therapy can help untangle:
                not just what to stop, but what stopping means to you.
              </p>

              <h2 className={h2ClassName} style={headingFont}>
                Where to start
              </h2>
              <p>You don’t need to overhaul your life this week. Start with three small moves.</p>
              <Steps
                items={[
                  <>
                    <strong className="font-semibold text-dark">Name the load.</strong> Write down everything
                    you carry, at work and at home, including invisible tasks like remembering, planning, and
                    checking. Seeing it on paper often explains the exhaustion better than any story about
                    your willpower.
                  </>,
                  <>
                    <strong className="font-semibold text-dark">Sort it.</strong> Mark each item{" "}
                    <em>mine to keep</em>, <em>could be shared</em>, or <em>could stop</em>. Be honest about
                    what you keep only because no one else would do it your way.
                  </>,
                  <>
                    <strong className="font-semibold text-dark">Move one thing.</strong> Pick one item to hand
                    off or let go, and don’t take it back. One is enough. Notice what comes up when you leave
                    it alone.
                  </>,
                ]}
              />
              <p>
                Some of the load won’t move. Workplaces have real limits, and caregiving doesn’t pause. Naming
                that isn’t giving up. It means you stop blaming yourself for a weight that was never yours
                alone.
              </p>

              <h2 className={h2ClassName} style={headingFont}>
                Where coping tools fit
              </h2>
              <p>
                Once there’s a little room, the tools start working the way they’re meant to.{" "}
                <a href="/journal" className={linkClassName}>Journaling</a> helps
                you notice patterns instead of documenting survival. Rest becomes recovery instead of a short
                pause before the next push.
              </p>
              <p>
                Coping strategies are for recovery. They were never meant to make up for an impossible load.
              </p>

              <h2 className={h2ClassName} style={headingFont}>
                Listen while you reflect
              </h2>
              <p>
                “Put Something Down” is the companion song from the Not Just Tired series. Let it play while you
                sit with the questions below.
              </p>
              <div className="relative w-full aspect-video overflow-hidden rounded-lg bg-dark/5">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}`}
                  title="Put Something Down, companion song from the Not Just Tired series"
                  className="absolute inset-0 h-full w-full"
                  loading="lazy"
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>

              <h2 className={h2ClassName} style={headingFont}>
                Questions to sit with
              </h2>
              <Bullets
                items={[
                  "What am I carrying that no one asked me to carry?",
                  "What would happen if I stopped doing one thing this week?",
                  "When I ask for help, what do I do while I wait?",
                  "Whose standard am I trying to meet?",
                ]}
              />
              <p className="italic">
                You deserve to thrive, not just survive. Sometimes that starts with putting something down.
              </p>

              <h2 className={h2ClassName} style={headingFont}>
                Related reading
              </h2>
              <Bullets
                items={relatedReading.map((post) => (
                  <a key={post.href} href={post.href} className={linkClassName}>
                    {post.title}
                  </a>
                ))}
              />

              <h2 className={h2ClassName} style={headingFont}>
                Sources
              </h2>
              <ul className="flex flex-col gap-2 pl-1 text-sm">
                {sources.map((source) => (
                  <li key={source.href} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-dusty shrink-0 mt-2" />
                    <a
                      href={source.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClassName}
                    >
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Related */}
            <p className="mt-10 text-sm text-dark/75 leading-relaxed">
              Related: learn more about{" "}
              <a href="/burnout-anxiety-therapy" className={linkClassName}>burnout and anxiety therapy for women</a>, or take the free{" "}
              <a href="/survival-role-quiz" className={linkClassName}>Survival Role quiz</a> to see which pattern is keeping you stuck.
            </p>

            {/* Author bio */}
            <div className="mt-14 pt-8 border-t border-cream-dark flex items-start gap-5">
              <div>
                <p className="font-medium text-dark mb-1">Jennifer Walker, LCSW</p>
                <p className="text-sm text-dark/75 leading-relaxed">
                  Licensed clinical social worker in Georgia &amp; Florida, specializing in anxiety, burnout,
                  and career transitions for high-performing women. Founder of Anxiety Therapy for Women.
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-10 p-8 rounded-2xl bg-sage-muted border border-sage-light text-center">
              <h3
                className="text-2xl md:text-3xl font-normal text-dark mb-3"
                style={headingFont}
              >
                Ready to put some of it down?
              </h3>
              <p className="text-sm text-dark/75 mb-6 max-w-md mx-auto">
                Book a free 15-minute consultation and let’s talk about what it would look like to carry
                less.
              </p>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand text-cream text-sm font-medium hover:bg-brand-dark transition-colors"
              >
                Book a Free Consultation
                <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
