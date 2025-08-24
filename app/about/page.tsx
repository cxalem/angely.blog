import { Metadata } from "next";
import Link from "next/link";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://cxalem.blog";

export async function generateMetadata(): Promise<Metadata> {
  const title = "About Alejandro Mena - Full Stack Developer & DevRel Engineer";
  const description =
    "Builder and educator focused on helping developers ship faster with great tooling, clear docs, and production‑grade examples. Currently open to new opportunities.";

  const ogImageUrl = `${baseUrl}/api/og?title=${encodeURIComponent(
    title
  )}&description=${encodeURIComponent(description)}&v=${Date.now()}`;

  return {
    title: "About",
    description,
    openGraph: {
      title,
      description,
      url: `${baseUrl}/about`,
      siteName: "cxalem.blog",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: "@_cxalem",
      site: "@_cxalem",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    other: {
      "twitter:card": "summary_large_image",
      "twitter:site": "@_cxalem",
      "twitter:creator": "@_cxalem",
      "twitter:title": title,
      "twitter:description": description,
      "twitter:image": ogImageUrl,
      "twitter:image:width": "1200",
      "twitter:image:height": "630",
      "twitter:image:alt": title,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-8 py-12">
        <header className="mb-10"></header>

        <section className="mb-10"></section>

        <section className="mb-10"></section>

        <section className="mb-10"></section>

        <section></section>
      </div>
    </div>
  );
}
