import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Skills } from "@/components/skills";
import { Projects } from "@/components/projects";
import { Research } from "@/components/research";
import { Leadership } from "@/components/leadership";
import { Achievements } from "@/components/achievements";
import { Certifications } from "@/components/certifications";
import { Education } from "@/components/education";
import { Contact } from "@/components/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Research />
      <Leadership />
      <Achievements />
      <Certifications />
      <Education />
      <Contact />
    </>
  );
}
