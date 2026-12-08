import { SiGithub, SiLinkedin } from "react-icons/si"
import { ArrowUp, ArrowUpRight, MapPin, Phone } from "lucide-react"
import { CopyEmail, LocalTime } from "@/components/footer-contact"
import Logo from "@/components/logo"
import { featuredProjects, profile } from "@/lib/content"

const columns = [
  {
    title: "Explore",
    links: [
      { label: "Work", href: "#projects" },
      { label: "Experience", href: "#experience" },
      { label: "Skills", href: "#skills" },
      { label: "About", href: "#about" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Featured work",
    links: featuredProjects.map(({ id, title }) => ({ label: title, href: `#${id}` })),
  },
]

const socials = [
  { label: "LinkedIn", href: profile.linkedin, Icon: SiLinkedin },
  { label: "GitHub", href: profile.github, Icon: SiGithub },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell relative pt-16 sm:pt-24">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:gap-x-10 lg:grid-cols-[1.7fr_0.7fr_1fr_1.3fr]">
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-4">
              <Logo className="size-14 rounded-2xl text-xl" />
              <div>
                <p className="text-2xl font-semibold leading-tight tracking-tight">{profile.name}</p>
                <p className="text-white/80">{profile.title}</p>
              </div>
            </div>
            <p className="mt-6 max-w-sm text-lg leading-relaxed text-white/85">
              Building production web apps and AI products, from Lahore for teams anywhere.
            </p>
            <ul className="mt-7 flex flex-wrap gap-3">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-12 items-center gap-2.5 rounded-xl border border-white/25 bg-white/5 px-5 font-medium transition-colors hover:border-crimson hover:bg-crimson"
                  >
                    <Icon className="size-4" aria-hidden="true" />
                    {label}
                    <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {columns.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h2 className="text-lg font-semibold">{title}</h2>
              <ul className="mt-4">
                {links.map(({ label, href }) => (
                  <li key={href}>
                    <a href={href} className="footer-link">{label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="col-span-2 lg:col-span-1">
            <h2 className="text-lg font-semibold">Get in touch</h2>
            <a href={`mailto:${profile.email}`} className="footer-link mt-4 break-all">{profile.email}</a>
            <p>
              <a href={profile.phoneHref} className="footer-link gap-2.5">
                <Phone className="size-4 text-ember" aria-hidden="true" />
                {profile.phone}
              </a>
            </p>
            <p className="flex gap-2.5 py-2 text-white/80">
              <MapPin className="mt-1 size-4 shrink-0 text-ember" aria-hidden="true" />
              <span>
                Lahore, Pakistan. Open to remote.
                <span className="block min-h-6 text-sm"><LocalTime /></span>
              </span>
            </p>
            <div className="mt-3">
              <CopyEmail />
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-5 border-t border-white/20 py-6">
          <p className="text-sm text-white/80">
            &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <a href="#top" className="group inline-flex min-h-11 items-center gap-3 font-medium">
            Back to top
            <span className="grid size-11 place-items-center rounded-full bg-white text-[#111111] transition-transform group-hover:-translate-y-1">
              <ArrowUp className="size-5" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>

      <p className="wordmark" aria-hidden="true">
        {[..."Full-Stack & AI"].map((letter, i) => (letter === " " ? " " : <span key={i}>{letter}</span>))}
      </p>
    </footer>
  )
}
