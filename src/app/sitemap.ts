import type { MetadataRoute } from "next";
import { nicheSlugs } from "@/lib/niches";
import { siteUrl } from "@/lib/seo";

export const dynamic = "force-static";

type Route = {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
};

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const routes: Route[] = [
    { path: "/", changeFrequency: "monthly", priority: 1 },
    { path: "/servicios/", changeFrequency: "monthly", priority: 0.9 },
    ...nicheSlugs.map((slug) => ({
      path: `/servicios/${slug}/`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { path: "/cv/", changeFrequency: "monthly", priority: 0.6 },
    { path: "/privacidad/", changeFrequency: "yearly", priority: 0.3 },
    { path: "/cookies/", changeFrequency: "yearly", priority: 0.3 },
    { path: "/terminos/", changeFrequency: "yearly", priority: 0.3 },
  ];

  return routes.map((route) => ({
    url: siteUrl(route.path),
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
