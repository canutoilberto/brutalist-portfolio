import Hero from "@/components/hero"
import About from "@/components/about"
import Skills from "@/components/skills"
import Projects from "@/components/projects"
import Contact from "@/components/contact"

export default function Home() {
  return (
    <main id="conteudo" tabIndex={-1} className="portfolio-home">
      <Hero />
      <Projects />
      <About />
      <Skills />
      <Contact />
    </main>
  )
}
