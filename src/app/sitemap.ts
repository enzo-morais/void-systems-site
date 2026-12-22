import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/store";

// sitemap.xml: só as páginas públicas (as páginas de bots ficam de fora: não há projetos novos).
const pages = ["", "/como-funciona", "/clientes", "/faq", "/sobre", "/equipe", "/termos", "/privacidade", "/reembolso"];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
