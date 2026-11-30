import { About } from "@/components/site/about"
import { Contact } from "@/components/site/contact"
import { Credentials } from "@/components/site/credentials"
import { Experience } from "@/components/site/experience"
import { Hero } from "@/components/site/hero"
import { Impact } from "@/components/site/impact"
import { Nav } from "@/components/site/nav"
import { Now } from "@/components/site/now"
import { Projects } from "@/components/site/projects"
import { Recognition } from "@/components/site/recognition"
import { Skills } from "@/components/site/skills"

export default function HomePage() {
  return (
    <>
      <a
        href="#now"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <Now />
        <About />
        <Experience />
        <Impact />
        <Projects />
        <Skills />
        <Recognition />
        <Credentials />
        <Contact />
      </main>
    </>
  )
}
