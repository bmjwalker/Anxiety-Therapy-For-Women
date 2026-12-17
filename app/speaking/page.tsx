import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Speaking | Jennifer Walker, LCSW",
  },
  description:
    "Universities, conferences, and organizations where Jennifer Walker, LCSW, has spoken.",
  alternates: { canonical: "https://anxietytherapyforwomen.com/speaking" },
  openGraph: {
    siteName: SITE_NAME,
    title: "Speaking | Jennifer Walker, LCSW",
    description:
      "Universities, conferences, and organizations where Jennifer Walker, LCSW, has spoken.",
    url: "https://anxietytherapyforwomen.com/speaking",
    type: "website",
    images: [
      { url: "/headshot.jpg", width: 800, height: 1000, alt: "Jennifer Walker, LCSW — anxiety and burnout therapist for women in Atlanta, Georgia" },
    ],
  },
};

const logos = [
  { file: "national-dropout-prevention-center.png", name: "National Dropout Prevention Center" },
  { file: "gpb-pbs.png", name: "Georgia Public Broadcasting (GPB) and PBS" },
  { file: "sswag.png", name: "School Social Workers Association of Georgia" },
  { file: "houston-county-georgia.png", name: "Houston County, Georgia" },
  { file: "university-of-georgia.png", name: "University of Georgia" },
  { file: "fort-valley-state-university.png", name: "Fort Valley State University" },
  { file: "georgia-state-university.png", name: "Georgia State University" },
  { file: "stephens-county-schools.png", name: "Stephens County Schools" },
  { file: "houston-county-school-district.png", name: "Houston County School District" },
  { file: "feed-the-city.png", name: "Feed the City" },
  { file: "affirming-our-identities.png", name: "Affirming Our Identities" },
];

export default function SpeakingPage() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="section-padding pt-24 pb-16" style={{ backgroundColor: "#F2F1EB" }}>
          <div className="section-container mx-auto">
            <h1
              className="text-4xl md:text-5xl font-light mb-10 leading-tight text-center"
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif", color: "#4A7C7E" }}
            >
              Where I&apos;ve Spoken
            </h1>

            <ul className="mx-auto flex max-w-5xl flex-wrap justify-center gap-6 md:gap-8">
              {logos.map((logo) => (
                <li
                  key={logo.file}
                  className="relative aspect-[2/1] w-[calc((100%-1.5rem)/2)] md:w-[calc((100%-4rem)/3)] lg:w-[calc((100%-6rem)/4)]"
                >
                  <Image
                    src={`/speaking/${logo.file}`}
                    alt={`${logo.name} logo`}
                    fill
                    sizes="(min-width: 1024px) 240px, (min-width: 768px) 33vw, 50vw"
                    className="object-contain mix-blend-multiply opacity-70 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
