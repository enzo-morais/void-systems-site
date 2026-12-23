import type { MetadataRoute } from "next";
import { negocios } from "@/config/negocios";
import { SITE_URL } from "@/config/store";

// sitemap.xml: todas as páginas do site.
const pages = ["", "/como-funciona", "/clientes", "/faq", "/sobre", "/termos", "/privacidade", "/reembolso", "/negocios", ...negocios.map((n) => `/${n.slug}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
