import { ArrowUpRight } from "lucide-react"
import { SiGithub } from "react-icons/si"
import { GuardrailVisual, PipelineVisual, RuleVisual, WaveVisual } from "@/components/project-visuals"
import { featuredProjects, moreProjects, profile, type Project } from "@/lib/content"

// One illustration per featured project, in order
const visuals = [GuardrailVisual, PipelineVisual, RuleVisual, WaveVisual]

function ArrowLink({ project }: { project: Project }) {
  if (!project.link) return null
  return (
    <a
      href={project.link.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${project.link.label}: ${project.title}`}
      className="grid size-12 shrink-0 place-items-center rounded-full border border-white/40 transition-colors hover:border-crimson hover:bg-crimson"
    >
      <ArrowUpRight className="size-5" aria-hidden="true" />
    </a>
  )
}

function Tags({ project }: { project: Project }) {
  return (
    <ul className="chips" aria-label="Details">
      {project.context && <li className="!border-white bg-white font-semibold text-[#111111]">{project.context}</li>}
      {project.technologies.map((tech) => <li key={tech}>{tech}</li>)}
    </ul>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="section-title">Featured solutions &amp; projects</h2>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-line">
            <SiGithub className="size-4" aria-hidden="true" />
            All code on GitHub
          </a>
        </div>

        <div className="mt-14 grid gap-x-8 gap-y-16 lg:grid-cols-2 lg:gap-y-8">
          {featuredProjects.map((project, i) => {
            const Visual = visuals[i]
            return (
              <article key={project.id} id={project.id} className="group lg:even:mt-36">
                <div className="wall overflow-hidden rounded-2xl pl-[8%] pt-[12%]">
                  <div className="rounded-tl-xl border-l border-t border-white/25 bg-[#111111] transition-transform duration-500 group-hover:-translate-x-1.5 group-hover:-translate-y-1.5 motion-reduce:transform-none">
                    <div className="flex items-center gap-1.5 border-b border-white/15 px-4 py-3" aria-hidden="true">
                      <span className="size-2.5 rounded-full bg-crimson" />
                      <span className="size-2.5 rounded-full bg-white/30" />
                      <span className="size-2.5 rounded-full bg-white/30" />
                    </div>
                    <div className="grid min-h-[21rem] place-items-center p-5 sm:p-8">
                      <Visual />
                    </div>
                  </div>
                </div>
                <div className="mt-6 flex items-start justify-between gap-6">
                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{project.title}</h3>
                    <p className="mt-1 text-ember">{project.tagline}</p>
                  </div>
                  <ArrowLink project={project} />
                </div>
                <p className="mt-4 leading-relaxed text-white/90">{project.description}</p>
                <ul className="mb-5 mt-3 list-disc space-y-1.5 pl-5 leading-relaxed text-muted-foreground marker:text-ember">
                  {project.details?.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
                <Tags project={project} />
              </article>
            )
          })}
        </div>

        <h2 className="mt-28 text-3xl tracking-tight sm:text-4xl">More projects</h2>
        <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {moreProjects.map((project) => (
            <li key={project.id} className="flex flex-col rounded-2xl border border-white/10 bg-card p-6 transition-colors hover:border-crimson sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold">{project.title}</h3>
                  <p className="mt-1 text-ember">{project.tagline}</p>
                </div>
                <ArrowLink project={project} />
              </div>
              <p className="mb-6 mt-4 leading-relaxed text-white/85">{project.description}</p>
              <div className="mt-auto">
                <Tags project={project} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
