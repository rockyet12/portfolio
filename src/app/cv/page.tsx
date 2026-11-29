import type { Metadata } from "next";
import { CvView } from "@/components/cv-view";

export const metadata: Metadata = {
  title: "CV — Roque J. Rivas, Desarrollador Full Stack",
  description:
    "Currículum de Roque J. Rivas: desarrollador full stack y docente en Buenos Aires. Backend con C# y .NET, frontend con React y Next.js, Clean Architecture y pruebas automatizadas.",
};

export default function CvPage() {
  return <CvView />;
}
