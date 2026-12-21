import type { Metadata } from "next";
import { CvView } from "@/components/cv-view";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "CV — Roque J. Rivas, Desarrollador Full Stack",
  description:
    "Currículum de Roque J. Rivas: desarrollador full stack y docente en Buenos Aires. Backend con C# y .NET, frontend con React y Next.js, Clean Architecture y pruebas automatizadas.",
  path: "/cv/",
  keywords: [
    "CV Roque Rivas",
    "currículum desarrollador full stack",
    "curriculum full stack developer",
    "desarrollador .NET Buenos Aires",
    "React Next.js developer Argentina",
  ],
});

export default function CvPage() {
  return <CvView />;
}
