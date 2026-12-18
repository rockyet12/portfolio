import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NicheView } from "@/components/niche-view";
import {
  nicheSlugs,
  niches,
  type NicheSlug,
} from "@/lib/niches";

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

  return {
    title: niche.metaTitle,
    description: niche.metaDescription,
    keywords: niche.keywords,
    openGraph: {
      type: "website",
      title: niche.metaTitle,
      description: niche.metaDescription,
      locale: "es_AR",
    },
  };
}

export default async function RubroPage({ params }: Props) {
  const { rubro } = await params;
  const niche = resolveNiche(rubro);
  if (!niche) notFound();

  return <NicheView niche={niche} />;
}
