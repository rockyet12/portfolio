import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Showcase } from "@/components/showcase";
import { LazyCodeLab } from "@/components/lazy-code-lab";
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
      <main id="main-content" className="pt-16 lg:pt-[4.5rem]">
        <Hero />
        <Showcase />
        <About />
        <Services />
        <ProblemSolving />
        <Work />
        <Stack />
        <LazyCodeLab />
        <Teaching />
        <Availability />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
