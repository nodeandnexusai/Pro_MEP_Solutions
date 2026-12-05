import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

const publicRoutes = [
  "",
  "/about-us",
  "/services",
  "/services/mep-design",
  "/services/cost-estimation",
  "/services/cad-drafting",
  "/trades",
  "/faqs",
  "/contact",
  "/privacy-policy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.map((route) => ({
    url: `${siteUrl}${route}`,
  }));
}
