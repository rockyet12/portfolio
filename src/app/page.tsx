import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { CodeLab } from "@/components/code-lab";
import { ProblemSolving } from "@/components/problem-solving";
import {
  About,
  Services,
  Work,
  Stack,
  Teaching,
  Availability,
  Contact,
  Footer,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      <Header />
      <main className="pt-16 lg:pt-[4.5rem]">
        <Hero />
        <About />
        <Services />
        <ProblemSolving />
        <Work />
        <Stack />
        <CodeLab />
        <Teaching />
        <Availability />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
