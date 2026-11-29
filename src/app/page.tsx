import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { CodeLab } from "@/components/code-lab";
import {
  About,
  Marquee,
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
      <main className="pt-14">
        <Hero />
        <Marquee />
        <About />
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
