import Navigation from "@/components/navigation"
import Hero from "@/components/hero"
import Projects from "@/components/projects"
import Experience from "@/components/experience"
import Skills from "@/components/skills"
import About from "@/components/about"
import AgentDemo from "@/components/agent-demo"
import Strengths from "@/components/strengths"
import Contact from "@/components/contact"
import Footer from "@/components/footer"

// The page is prerendered; refresh it daily so the footer year stays current
export const revalidate = 86400

export default function Home() {
  return (
    <>
      <a href="#main" className="btn sr-only btn-solid focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60]">
        Skip to content
      </a>
      <Navigation />
      <main id="main">
        <Hero />
        <Projects />
        <Strengths />
        <Experience />
        <AgentDemo />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
