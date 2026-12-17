import Image from "next/image";
import { BOOKING_URL } from "@/lib/booking";

export default function About({
  showSpeakingLink = false,
}: {
  // Adds the speaking sentence after the supervision one. Only the /about page turns it on.
  showSpeakingLink?: boolean;
}) {
  return (
    <section id="about" className="section-padding" style={{ backgroundColor: "#F4F1EE" }}>
      <div className="section-container">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px w-12 bg-dusty" />
          <span className="text-xs tracking-widest uppercase text-dusty font-medium">
            About
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left — Headshot (sticky so it stays visible while reading) */}
          <div className="relative lg:sticky lg:top-28">
            <div className="relative rounded-2xl overflow-hidden aspect-[3/4] max-w-md mx-auto lg:mx-0">
              <Image
                src="/headshot.jpg"
                alt="Jennifer Walker, LCSW, anxiety therapist for women in Atlanta, Georgia"
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
              <div className="absolute bottom-0 left-0 right-0 h-1/4 bg-gradient-to-t from-brand/20 to-transparent" />
            </div>

            {/* Supporting detail card */}
            <div className="absolute -bottom-6 -right-4 lg:-right-10 bg-white rounded-xl shadow-lg p-5 max-w-xs hidden sm:block border border-cream-dark">
              <p className="text-[11px] uppercase tracking-[0.25em] text-dusty font-semibold mb-2">
                Experience
              </p>
              <p className="text-sm text-dark/80 leading-relaxed">
                20+ years supporting women through burnout, identity shifts, and life transitions with a direct, compassionate approach.
              </p>
            </div>
          </div>

          {/* Right — Bio content */}
          <div className="lg:pt-4">
            <h2
              className="text-4xl md:text-5xl font-normal text-dark mb-2"
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
            >
              Jennifer Walker,{" "}
              <span className="italic text-brand">LCSW</span>
            </h2>
            <div className="h-1 w-12 rounded-full mb-4" style={{ backgroundColor: "#C4897B" }} aria-hidden="true" />

            {/* My Journey */}
            <h3
              className="text-2xl md:text-3xl font-light text-dark mb-6"
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
            >
              My <span className="italic text-brand">Journey</span>
            </h3>

            <div className="space-y-5 text-dark/80 text-base leading-relaxed">
              <p>
                Finding the right therapist is important yet can feel intimidating. I remember my
                first time picking a therapist — I was like: <em>&ldquo;Where do I even start? Will they
                understand me? What if it&rsquo;s awkward? What if I don&rsquo;t like them?&rdquo;</em> The process can
                feel overwhelming, especially when you&rsquo;re already navigating challenges that brought
                you to therapy in the first place. It&rsquo;s a vulnerable step, and it takes courage to
                explore this path.
              </p>

              <p>
                As a biracial woman, I&rsquo;ve navigated the intricate paths of personal identity and
                growth, shaped by experiences of belonging to multiple worlds. This perspective gives
                me a unique lens to support women in interracial relationships and those who have grown
                up as the minority in their community. While these experiences inform my work, my focus
                is on connecting with women of all backgrounds, particularly high-performing professional
                women navigating the complexities of life transitions, anxiety, identity, and self-worth.
              </p>

              <p>
                With over 20 years of diverse experience across K–12 and higher education, community
                mental health, private practice, non-profits, and corporate wellness, I bring a broad
                understanding of the unique challenges women face in different environments. My approach
                is tailored to support women grappling with toxic work or relationship dynamics, striving
                to find balance, and seeking to reclaim their confidence and sense of self.
              </p>

              <p>
                I&rsquo;m committed to creating a safe, confidential, non-judgmental space where women can
                feel seen and heard.
              </p>

              <p>
                As a successful woman, it&rsquo;s often hard to be vulnerable, but I am here to support you.
                I welcome honesty, humor, and direct communication while maintaining a compassionate
                atmosphere. My goal is to empower women to reach their full potential and navigate
                life&rsquo;s transitions with confidence.
              </p>

              <p>
                Women working with me often appreciate not only the progress made during our sessions
                but also the practical tools they gain to continue their self-discovery and growth
                between sessions.
              </p>

              <p>
                If you&rsquo;re ready to explore this journey together, I invite you to schedule a free
                15-minute consultation to see if we&rsquo;re a good fit.
              </p>

              <p>
                In addition to my work with clients, I provide clinical supervision for LMSWs
                working toward LCSW licensure in Georgia.{" "}
                <a
                  href="/supervision"
                  className="text-brand underline underline-offset-2 hover:text-brand-dark transition-colors"
                >
                  Learn more about clinical supervision
                </a>
                .
                {showSpeakingLink && (
                  <>
                    {" "}I also speak to organizations about burnout and anxiety in high-performing
                    women.{" "}
                    <a
                      href="/speaking"
                      className="text-brand underline underline-offset-2 hover:text-brand-dark transition-colors"
                    >
                      Learn more about speaking
                    </a>
                    .
                  </>
                )}
              </p>
            </div>

            {/* Pull quote */}
            <blockquote className="pull-quote">
              &ldquo;Compassionate curiosity is the path to change.&rdquo;
            </blockquote>

            {/* CTA */}
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary px-7 py-3.5 text-sm"
            >
              Schedule a Free Consultation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
