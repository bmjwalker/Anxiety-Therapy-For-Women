"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { archivedPosts, formatIsoDate } from "@/lib/archived-posts";
import { ArrowRight, Calendar } from "lucide-react";

const posts = [
  {
    slug: "why-self-care-isnt-fixing-your-burnout",
    category: "Anxiety & Burnout",
    title: "Why Self-Care Isn’t Fixing Your Burnout (And What Has to Come First)",
    date: "December 12, 2026",
    readTime: "6 min read",
    excerpt:
      "Journaling and meditation can’t outpace an impossible load. A therapist explains why burnout is a load problem and what has to change first.",
  },
  {
    slug: "endurance-isnt-resilience-why-high-performing-women-burn-out",
    category: "Anxiety & Burnout",
    title: "Endurance Isn’t Resilience: Why High-Performing Women Burn Out Even When Support Exists",
    date: "November 9, 2026",
    readTime: "7 min read",
    excerpt:
      "Having support isn’t the same as feeling allowed to use it. Here’s what new research says about engaged, capable women who are quietly running on empty.",
  },
  {
    slug: "seasonal-depression-isnt-a-character-flaw-its-a-pattern-you-can-prepare-for",
    category: "Anxiety & Burnout",
    title: "Seasonal Depression Isn't a Character Flaw. It's a Pattern You Can Prepare For.",
    date: "September 22, 2026",
    readTime: "5 min read",
    excerpt:
      "Seasonal depression follows a predictable pattern. Learn why starting therapy before the fall time change beats waiting until the holidays hit.",
  },
  {
    slug: "the-benefits-youre-not-using",
    category: "Anxiety & Burnout",
    title: "The Benefits You Didn't Know You Were Allowed to Use",
    date: "August 9, 2026",
    readTime: "4 min read",
    excerpt:
      "You likely have access to FMLA, disability leave, and paid benefits that cover anxiety and burnout, not just physical illness. Here's what most women don't know they can use.",
  },
  {
    slug: "the-real-reason-youre-exhausted-its-not-the-chores",
    category: "Anxiety & Burnout",
    title: "The Real Reason You're Exhausted: It's Not the Chores",
    date: "June 19, 2026",
    readTime: "5 min read",
    excerpt:
      "You can split the chores evenly and still be bone-tired. The real culprit is the mental load — the invisible labor of noticing, tracking, and anticipating that never turns off.",
  },
  {
    slug: "why-high-performing-women-people-please",
    category: "Anxiety & Burnout",
    title: "Why High-Performing Women Say What Others Want to Hear (And What's Really Happening Beneath the Surface)",
    date: "June 3, 2026",
    readTime: "7 min read",
    excerpt:
      "You know how to read a room and keep everyone around you comfortable — even when it costs you something real. Here's what that pattern actually is, and why it isn't a character flaw.",
  },
  {
    slug: "the-science-of-burnout-what-the-research-actually-says-and-why-youre-not-just-tired",
    category: "Anxiety & Burnout",
    title: "The Science of Burnout: What the Research Actually Says (And Why You're Not Just 'Tired')",
    date: "May 15, 2026",
    readTime: "7 min read",
    excerpt:
      "Burnout is a clinical phenomenon affecting over 50% of U.S. workers — yet it's still dismissed as weakness. Here's what the research actually says, and why understanding it changes everything about recovery.",
  },
  {
    slug: "high-functioning-burnout-in-women-why-youre-exhausted-even-if-youre-still-showing-up",
    category: "Anxiety & Burnout",
    title: "High-Functioning Burnout in Women: Why You're Exhausted Even If You're Still Showing Up",
    date: "April 25, 2026",
    readTime: "6 min read",
    excerpt:
      "You're meeting deadlines, showing up for everyone, keeping it all together — and you're utterly depleted. High-functioning burnout is real, and it's affecting more women than ever.",
  },
  {
    slug: "adhd-high-performers-why-youre-not-meant-to-be-disciplined-and-why-thats-your-superpower",
    category: "Resilience & Mental Health",
    title: "ADHD High Performers — Why You're Not Meant to Be 'Disciplined' (And Why That's Your Superpower)",
    date: "November 9, 2025",
    readTime: "8 min read",
    excerpt:
      "Traditional productivity advice was not designed for the ADHD brain. Discover why your dopamine-driven motivation is a feature, not a bug — and how to harness it for authentic high performance.",
  },
  {
    slug: "why-high-performing-women-overthink",
    category: "Personal Growth",
    title: "Why High-Performing Women Overthink (and How to Break the Cycle)",
    date: "August 24, 2025",
    readTime: "5 min read",
    excerpt:
      "Rumination feels productive — like you're solving problems — but it often keeps high achievers stuck in anxiety loops. These evidence-based techniques will help you interrupt the cycle for good.",
  },
];

const legacyPosts = archivedPosts.map((post) => ({
  ...post,
  href: `/blog/archive/${post.slug}`,
  category: "Legacy Archive",
}));

const sortedLegacyPosts = [...legacyPosts].sort((a, b) => {
  if (a.date && b.date) return b.date.localeCompare(a.date);
  if (a.date) return -1;
  if (b.date) return 1;
  return 0;
});

function getLegacyCategory(title: string) {
  if (/burnout|stress|recovery/i.test(title)) return "Burnout & Recovery";
  if (/anxiety|overthink|rumination|sensitive|mental strength/i.test(title)) return "Anxiety & Mindset";
  if (/perfectionism|self-worth|identity|confidence|mindset|perspective/i.test(title)) return "Perfectionism & Confidence";
  if (/ADHD|productivity/i.test(title)) return "ADHD & Productivity";
  if (/career|workplace|teachers|health insurance/i.test(title)) return "Career & Work";
  if (/life transitions|unstuck|uncertainty|change your life/i.test(title)) return "Life Transitions";
  if (/walk|wellness|growth|deserve/i.test(title)) return "Wellness & Growth";
  return "Archived Insights";
}

export default function BlogPage() {
  const [showAllLegacyPosts, setShowAllLegacyPosts] = useState(false);
  const visibleLegacyPosts = showAllLegacyPosts
    ? sortedLegacyPosts
    : sortedLegacyPosts.slice(0, 4);

  return (
    <>
      <Header />
      <main>
        <section className="bg-cream pt-24 pb-16">
          <div className="section-container">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-12 bg-dusty" />
              <span className="text-xs tracking-widest uppercase text-dusty font-medium">Blog</span>
            </div>
            <h1
              className="text-5xl md:text-6xl font-normal text-dark mb-4"
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
            >
              Insights &amp; tools for the{" "}
              <span className="italic text-brand">women who lead</span>
            </h1>
            <p className="text-base md:text-lg text-dark/75 max-w-2xl">
              Evidence-based guidance on anxiety, burnout recovery, and authentic living — written for high-performing women who are ready to stop surviving and start thriving.
            </p>
          </div>
        </section>

        <section className="bg-white section-padding">
          <div className="section-container">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {posts.map((post) => (
                <article
                  key={post.slug}
                  className="flex flex-col bg-cream rounded-2xl overflow-hidden border border-cream-dark card-hover"
                >
                  <div className="h-1 bg-gradient-to-r from-brand to-sage" />
                  <div className="flex flex-col flex-1 p-7">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-mist-light text-brand border border-mist">
                        {post.category}
                      </span>
                      <div className="flex items-center gap-1 text-xs text-dark/75">
                        <Calendar size={11} />
                        {post.date}
                      </div>
                      <span className="text-xs text-dark/75 ml-auto">{post.readTime}</span>
                    </div>
                    <h2
                      className="text-xl font-medium text-dark mb-3 leading-snug"
                      style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                    >
                      {post.title}
                    </h2>
                    <p className="text-sm text-dark/75 leading-relaxed flex-1 mb-6">
                      {post.excerpt}
                    </p>
                    <a
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:text-brand-dark transition-colors"
                    >
                      Read More
                      <ArrowRight size={13} />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-16">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-12 bg-dusty" />
                <span className="text-xs tracking-widest uppercase text-dusty font-medium">
                  Legacy Archive
                </span>
              </div>
              <h2
                className="text-3xl md:text-4xl font-normal text-dark mb-4"
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
              >
                Earlier Articles
              </h2>
              <p className="text-dark/75 mb-8 max-w-2xl">
                A curated collection of earlier articles for continued reading.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {visibleLegacyPosts.map((post) => {
                  const articleCategory =
                    post.category === "Legacy Archive" ? getLegacyCategory(post.title) : post.category;

                  return (
                  <article
                    key={post.href}
                    className="flex flex-col bg-cream rounded-2xl overflow-hidden border border-cream-dark card-hover"
                  >
                    <div className="h-1 bg-gradient-to-r from-dusty to-sage" />
                    <div className="flex flex-col flex-1 p-7">
                      <div className="mb-4 flex flex-wrap items-center gap-2 text-xs text-dark/75">
                        <span className="inline-flex items-center rounded-full border border-mist bg-mist-light px-3 py-1 font-medium text-brand whitespace-nowrap">
                          {articleCategory}
                        </span>
                        {post.date && (
                          <span className="inline-flex items-center gap-1 whitespace-nowrap">
                            <Calendar size={11} />
                            {formatIsoDate(post.date)}
                          </span>
                        )}
                        <span className="inline-flex items-center whitespace-nowrap text-dark/65 ml-auto sm:ml-0">
                          {post.readTime}
                        </span>
                      </div>
                      <h3
                        className="text-xl font-medium text-dark mb-3 leading-snug"
                        style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                      >
                        {post.title}
                      </h3>
                      <p className="text-sm text-dark/75 leading-relaxed flex-1 mb-6">{post.excerpt}</p>
                      <a
                        href={post.href}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:text-brand-dark transition-colors"
                      >
                        Open archived post
                        <ArrowRight size={13} />
                      </a>
                    </div>
                  </article>
                  );
                })}
              </div>

              {sortedLegacyPosts.length > 4 && (
                <div className="mt-6 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setShowAllLegacyPosts((prev) => !prev)}
                    className="inline-flex items-center gap-2 rounded-full border border-brand px-5 py-3 text-sm font-medium text-brand hover:bg-brand-muted transition-colors"
                  >
                    {showAllLegacyPosts ? "Show less archived blogs" : "Show more archived blogs"}
                    <ArrowRight size={14} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
