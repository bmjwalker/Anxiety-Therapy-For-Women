import { SITE_NAME } from "@/lib/site";

const BASE_URL = "https://anxietytherapyforwomen.com";

type Props = {
  slug: string;
  headline: string;
  description: string;
  datePublished: string;
  image?: string;
};

// Structured data (schema.org BlogPosting) so search engines can show
// each post as an article by Jennifer Walker, LCSW, with its publish date.
export default function BlogPostingSchema({
  slug,
  headline,
  description,
  datePublished,
  image = "/headshot.jpg",
}: Props) {
  const url = `${BASE_URL}/blog/${slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline,
    description,
    datePublished,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image: image.startsWith("http") ? image : `${BASE_URL}${image}`,
    inLanguage: "en-US",
    author: {
      "@type": "Person",
      "@id": `${BASE_URL}/#jennifer-walker`,
      name: "Jennifer Walker, LCSW",
      url: `${BASE_URL}/about`,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${BASE_URL}/#business`,
      name: SITE_NAME,
      url: BASE_URL,
      logo: { "@type": "ImageObject", url: `${BASE_URL}/logo.png` },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
