import { about, education } from "@/lib/content"

export default function About() {
  const [lead, ...rest] = about

  return (
    <section id="about" className="section">
      <div className="shell">
        <h2 className="section-title">The engineer behind the code</h2>
        <p className="mt-10 max-w-5xl text-2xl leading-snug tracking-tight sm:text-3xl sm:leading-snug">{lead}</p>
        <div className="mt-12 grid gap-8 lg:grid-cols-3 lg:gap-12">
          {rest.map((paragraph) => (
            <p key={paragraph} className="text-lg leading-relaxed text-white/85">{paragraph}</p>
          ))}
          <div className="panel self-start p-6 sm:p-8">
            <h3 className="text-2xl font-semibold">Education</h3>
            <p className="mt-4 text-lg font-semibold text-ember">{education.degree}</p>
            <p className="mt-1">{education.school}</p>
            <p className="mt-1 text-white/80">{education.period}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
