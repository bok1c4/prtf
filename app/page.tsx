import Container from "@/components/ui/Container";
import Hero from "@/sections/Hero";
import Work from "@/sections/Work";
import Experience from "@/sections/Experience";
import About from "@/sections/About";
import Contact from "@/sections/Contact";

/** Order (S-2, S-4): who the owner is, then every project by category, then
 *  experience, about and contact. */
export default function Home() {
  return (
    <>
      <Hero />
      <Container width="full" className="space-y-6 pb-8">
        <Work />
        <Experience />
        <About />
        <Contact />
      </Container>
    </>
  );
}
