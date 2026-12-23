import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/store";

// sitemap.xml: todas as páginas do site.
const pages = ["", "/como-funciona", "/clientes", "/faq", "/sobre", "/termos", "/privacidade", "/reembolso"];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
