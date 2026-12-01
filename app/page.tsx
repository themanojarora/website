import { Contact } from "@/components/site/contact"
import { Credentials } from "@/components/site/credentials"
import { Method } from "@/components/site/method"
import { Overview } from "@/components/site/overview"
import { ProfileSection } from "@/components/site/profile-section"
import { Projects } from "@/components/site/projects"
import { MobileBar, Rail } from "@/components/site/rail"
import { Recognition } from "@/components/site/recognition"
import { Skills } from "@/components/site/skills"

export default function HomePage() {
  return (
    <>
      <a
        href="#overview"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <MobileBar />
      <div className="mx-auto max-w-[1280px] px-5 md:px-8 lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-16 lg:px-12 xl:gap-24">
        <Rail />
        <main className="min-w-0">
          <Overview />
          <ProfileSection />
          <Projects />
          <Method />
          <Skills />
          <Recognition />
          <Credentials />
          <Contact />
        </main>
      </div>
    </>
  )
}
