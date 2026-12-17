import { SITE_NAME, SITE_URL } from "@/lib/site";

// Site-wide structured data (JSON-LD) so search engines understand the practice.
// Telehealth only: no street address, postal code, geo coordinates or opening hours.
const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://anxietytherapyforwomen.com/#website",
      "name": SITE_NAME,
      "url": SITE_URL,
      "publisher": { "@id": "https://anxietytherapyforwomen.com/#practice" },
    },
    {
      "@type": ["ProfessionalService", "MedicalBusiness"],
      "@id": "https://anxietytherapyforwomen.com/#practice",
      "name": SITE_NAME,
      "legalName": "J&K Walker, LLC",
      "alternateName": "Jennifer Walker, LCSW",
      "url": "https://anxietytherapyforwomen.com",
      "email": "jennifer@anxietytherapyforwomen.com",
      "description":
        "Telehealth therapy for high-performing women in Georgia and Florida, specializing in anxiety, burnout, perfectionism, and chronic stress. Based in Atlanta, GA.",
      "logo": "https://anxietytherapyforwomen.com/logo.png",
      "image": "https://anxietytherapyforwomen.com/logo.png",
      "serviceType": ["Mental Health Service", "Psychotherapy"],
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Atlanta",
        "addressRegion": "GA",
        "addressCountry": "US",
      },
      "areaServed": [
        { "@type": "State", "name": "Georgia" },
        { "@type": "State", "name": "Florida" },
      ],
      "knowsAbout": [
        "Anxiety",
        "Burnout",
        "Perfectionism",
        "Chronic stress",
        "Overthinking",
        "Life transitions",
      ],
      "founder": { "@id": "https://anxietytherapyforwomen.com/#jennifer-walker" },
      "sameAs": [
        "https://www.instagram.com/clarityforhpwomen/",
        "https://www.youtube.com/@HighPerformingWomen",
        "https://www.facebook.com/profile.php?id=100073222913867",
      ],
    },
    {
      "@type": "Person",
      "@id": "https://anxietytherapyforwomen.com/#jennifer-walker",
      "name": "Jennifer Walker",
      "givenName": "Jennifer",
      "familyName": "Walker",
      "honorificSuffix": "LCSW",
      "jobTitle": "Licensed Clinical Social Worker",
      "description":
        "Licensed Clinical Social Worker (LCSW) with 20+ years of experience supporting high-performing professional women through burnout, anxiety, life transitions, and career clarity.",
      "url": "https://anxietytherapyforwomen.com/about",
      "image": "https://anxietytherapyforwomen.com/headshot.jpg",
      "worksFor": { "@id": "https://anxietytherapyforwomen.com/#practice" },
      "knowsAbout": [
        "Anxiety",
        "Burnout",
        "Perfectionism",
        "Chronic stress",
        "Overthinking",
        "Life transitions",
        "Anxiety Therapy",
        "Burnout Recovery",
        "Career Clarity",
        "Cognitive Behavioral Therapy",
        "Dialectical Behavior Therapy",
        "Trauma-Informed Care",
        "High-Performing Professional Women",
      ],
      "hasCredential": {
        "@type": "EducationalOccupationalCredential",
        "name": "Licensed Clinical Social Worker (LCSW)",
        "credentialCategory": "license",
        "recognizedBy": [
          {
            "@type": "Organization",
            "name": "Georgia Composite Board of Professional Counselors, Social Workers and Marriage & Family Therapists",
          },
          { "@type": "Organization", "name": "Florida Department of Health" },
        ],
      },
      "sameAs": [
        "https://www.psychologytoday.com/profile/289498",
        "https://www.pinterest.com/jenniferwalkerlcsw/",
      ],
    },
  ],
};

export default function SiteSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(siteSchema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
