import type { Metadata } from "next";
import { siteUrl } from "@/lib/site";

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
};

export function createPageMetadata({
  title,
  description,
  path,
}: PageMetadataInput): Metadata {
  const socialTitle = `${title} | Pro MEP Solution`;
  const socialImage = "/images/pro-mep-logo.png";

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description,
      url: path,
      siteName: "Pro MEP Solution",
      locale: "en_US",
      type: "website",
      images: [{ url: socialImage, width: 1024, height: 667, alt: "Pro MEP Solution" }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [socialImage],
    },
  };
}
