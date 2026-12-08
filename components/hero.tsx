import type { CSSProperties } from "react"
import type { IconType } from "react-icons"
import {
  SiDocker, SiGithub, SiGraphql, SiLinkedin, SiMongodb, SiN8N, SiNestjs, SiNextdotjs, SiNodedotjs,
  SiOpenai, SiPostgresql, SiReact, SiSocketdotio, SiStripe, SiSupabase, SiTailwindcss, SiTypescript, SiWebrtc,
} from "react-icons/si"
import { Phone } from "lucide-react"
import { profile } from "@/lib/content"

const socials = [
  { label: "LinkedIn", href: profile.linkedin, Icon: SiLinkedin },
  { label: "GitHub", href: profile.github, Icon: SiGithub },
  { label: `Call ${profile.phone}`, href: profile.phoneHref, Icon: Phone },
]

const keys: { Icon: IconType; tone?: string }[] = [
  { Icon: SiReact }, { Icon: SiNextdotjs, tone: "key-red" }, { Icon: SiTailwindcss }, { Icon: SiTypescript },
  { Icon: SiNestjs }, { Icon: SiOpenai, tone: "key-white" }, { Icon: SiNodedotjs, tone: "key-red" }, { Icon: SiWebrtc },
  { Icon: SiGraphql, tone: "key-red" }, { Icon: SiPostgresql }, { Icon: SiSupabase }, { Icon: SiStripe, tone: "key-white" },
  { Icon: SiDocker }, { Icon: SiMongodb }, { Icon: SiN8N, tone: "key-red" }, { Icon: SiSocketdotio },
]

const stack = [
  { name: "React", Icon: SiReact }, { name: "Next.js", Icon: SiNextdotjs }, { name: "NestJS", Icon: SiNestjs },
  { name: "Node.js", Icon: SiNodedotjs }, { name: "TypeScript", Icon: SiTypescript },
  { name: "PostgreSQL", Icon: SiPostgresql }, { name: "OpenAI", Icon: SiOpenai },
]

export default function Hero() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <div className="hero-glow -z-10" aria-hidden="true" />
        <div className="shell grid items-center gap-6 pb-16 pt-32 lg:min-h-[min(52rem,100svh)] lg:grid-cols-[1.05fr_1fr] lg:pb-24">
          <div className="enter">
            <h1 className="text-[clamp(2.6rem,5.4vw,4.6rem)] font-normal leading-[1.08] tracking-[-0.04em]">
              Muhammad Afzal,
              <br />
              <strong className="font-bold">Full-Stack &amp; AI Engineer</strong>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">{profile.summary}</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#contact" className="btn btn-solid">Let&apos;s talk</a>
              <a href="#projects" className="btn btn-line">See my work</a>
              <div className="flex">
                {socials.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                    className="grid size-12 place-items-center rounded-lg transition-colors hover:bg-white/15"
                  >
                    <Icon className="size-5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="grid h-[24rem] place-items-center sm:h-[34rem]" aria-hidden="true">
            <div className="keys">
              {keys.map(({ Icon, tone }, i) => (
                <div key={i} className={`key ${tone ?? ""}`} style={{ "--i": (i * 7) % 16 } as CSSProperties}>
                  <Icon />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ul className="shell flex flex-wrap items-center justify-center gap-x-10 gap-y-5 py-8 lg:justify-between" aria-label="Core technologies">
        {stack.map(({ name, Icon }) => (
          <li key={name} className="flex items-center gap-2.5 text-lg font-medium text-white/80">
            <Icon className="size-6" aria-hidden="true" />
            {name}
          </li>
        ))}
      </ul>
    </>
  )
}
