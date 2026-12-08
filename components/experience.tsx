import { ChevronDown } from "lucide-react"
import { experience } from "@/lib/content"

function Emphasized({ text }: { text: string }) {
  return text.split("**").map((part, i) =>
    i % 2 ? (
      <strong key={i} className="font-semibold text-ember">
        {part}
      </strong>
    ) : (
      part
    ),
  )
}

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="shell">
        <h2 className="section-title text-center">
          Professional
          <br />
          experience and impact
        </h2>
        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div className="wall hidden h-[34rem] overflow-hidden rounded-2xl lg:sticky lg:top-28 lg:block">
            <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className="size-full" aria-hidden="true">
              <defs>
                <pattern id="halftone" width="7" height="7" patternUnits="userSpaceOnUse">
                  <rect width="7" height="7" fill="#140405" />
                  <circle cx="3.5" cy="3.5" r="1.6" fill="#a31b20" />
                </pattern>
              </defs>
              <text x="200" y="245" textAnchor="middle" fontSize="235" fontWeight="800" className="glow-text">M</text>
              <text x="200" y="440" textAnchor="middle" fontSize="235" fontWeight="800" className="glow-text">A</text>
            </svg>
          </div>

          <div>
            {experience.map((job, i) => (
              <details key={job.company} open={i < 2} className="group border-b border-white/25 first:-mt-6">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6">
                  <div>
                    <p className="text-ember">{job.company}</p>
                    <h3 className="mt-1 text-xl font-semibold sm:text-2xl">{job.title}</h3>
                    <p className="mt-1 text-muted-foreground">{job.period}, {job.location}</p>
                  </div>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/30 transition-transform group-open:rotate-180">
                    <ChevronDown className="size-5" aria-hidden="true" />
                  </span>
                </summary>
                <ul className="list-disc space-y-2.5 pb-8 pl-5 leading-relaxed text-white/85 marker:text-ember">
                  {job.highlights.map((highlight) => (
                    <li key={highlight}>
                      <Emphasized text={highlight} />
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
