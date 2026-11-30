import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { CodeLab } from "@/components/code-lab";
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
