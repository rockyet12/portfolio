import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NicheView } from "@/components/niche-view";
import {
  nicheSlugs,
  niches,
  type NicheSlug,
} from "@/lib/niches";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return nicheSlugs.map((rubro) => ({ rubro }));
}

type Props = {
  params: Promise<{ rubro: string }>;
};

function resolveNiche(rubro: string) {
  return niches[rubro as NicheSlug];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { rubro } = await params;
  const niche = resolveNiche(rubro);
  if (!niche) return {};

  return pageMetadata({
    title: niche.metaTitle,
    description: niche.metaDescription,
    path: `/servicios/${niche.slug}/`,
    keywords: niche.keywords,
  });
}

export default async function RubroPage({ params }: Props) {
  const { rubro } = await params;
  const niche = resolveNiche(rubro);
  if (!niche) notFound();

  return <NicheView niche={niche} />;
}
