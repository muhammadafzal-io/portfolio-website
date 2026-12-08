"use client"

import { useEffect, useRef, useState } from "react"
import { motion, MotionConfig, useMotionValueEvent, useScroll } from "framer-motion"
import { ArrowRight, Menu, X } from "lucide-react"
import Logo from "@/components/logo"
import { profile } from "@/lib/content"
import { cn } from "@/lib/utils"

const navItems = [
  { label: "Work", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Skills", id: "skills" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
]

export default function Navigation() {
  const [active, setActive] = useState("")
  const [scrolled, setScrolled] = useState(false)
  const menu = useRef<HTMLDialogElement>(null)
  const { scrollY, scrollYProgress } = useScroll()

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 60))

  // Highlight the section crossing the middle of the screen
  useEffect(() => {
    const visible = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) visible.add(target.id)
          else visible.delete(target.id)
        }
        setActive(navItems.find(({ id }) => visible.has(id))?.id ?? "")
      },
      { rootMargin: "-45% 0px -54% 0px" },
    )
    for (const { id } of navItems) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [])

  // A menu left open would stay over the page once the desktop links appear
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)")
    const close = () => menu.current?.close()
    desktop.addEventListener("change", close)
    return () => desktop.removeEventListener("change", close)
  }, [])

  const closeMenu = () => menu.current?.close()

  return (
    <MotionConfig reducedMotion="user">
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
        <nav
          aria-label="Main"
          className={cn(
            "pointer-events-auto relative mx-auto overflow-hidden rounded-2xl border border-white/20 backdrop-blur-xl transition-[max-width,background-color,box-shadow] duration-500 motion-reduce:transition-none",
            scrolled ? "max-w-5xl bg-[#111111]/90 shadow-[0_16px_50px_rgb(0_0_0/0.6)]" : "max-w-[77.5rem] bg-[#111111]/60",
          )}
        >
          <div className="flex h-[4.25rem] items-center justify-between gap-4 px-3">
            <a href="#top" className="flex items-center gap-3 rounded-xl">
              <Logo />
              <span className="whitespace-nowrap leading-tight">
                <span className="block font-semibold">{profile.name}</span>
                <span className="block text-xs text-white/75">{profile.title}</span>
              </span>
            </a>

            <ul className="hidden rounded-xl border border-white/10 bg-white/5 p-1 lg:flex">
              {navItems.map(({ label, id }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={active === id ? "location" : undefined}
                    className={cn("relative block rounded-lg px-4 py-2 text-[15px] font-medium transition-colors", active === id ? "text-white" : "text-white/80 hover:text-white")}
                  >
                    {active === id && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-lg bg-crimson shadow-[inset_0_1px_0_rgb(255_255_255/0.35)]"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      />
                    )}
                    <span className="relative">{label}</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2">
              <a href="#contact" className="btn btn-solid group hidden min-h-11 rounded-xl py-2 pl-5 pr-2 sm:inline-flex">
                Let&apos;s talk
                <span className="grid size-7 place-items-center rounded-lg bg-[#111111] text-white transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="size-4" aria-hidden="true" />
                </span>
              </a>
              <button
                type="button"
                onClick={() => menu.current?.showModal()}
                aria-haspopup="dialog"
                aria-label="Open menu"
                className="grid size-11 place-items-center rounded-xl border border-white/20 transition-colors hover:bg-white/15 lg:hidden"
              >
                <Menu className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>
          <motion.div
            aria-hidden="true"
            style={{ scaleX: scrollYProgress }}
            className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gradient-to-r from-crimson via-[#ff5a50] to-white"
          />
        </nav>
      </header>

      <dialog ref={menu} aria-label="Menu" className="menu m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-[#111111] text-white">
        <div className="relative isolate flex min-h-full flex-col p-5 sm:p-8">
          <div className="menu-glow" aria-hidden="true" />
          <div className="flex items-center justify-between">
            <Logo />
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close menu"
              className="grid size-12 place-items-center rounded-xl border border-white/30 transition-colors hover:bg-white/15"
            >
              <X className="size-6" aria-hidden="true" />
            </button>
          </div>
          <ul className="my-auto py-8">
            {navItems.map(({ label, id }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={closeMenu}
                  aria-current={active === id ? "location" : undefined}
                  className="flex items-center justify-between border-b border-white/15 py-4 text-4xl font-semibold tracking-tight aria-[current]:text-ember"
                >
                  {label}
                  <ArrowRight className="size-6" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <a href={`mailto:${profile.email}`} className="btn btn-solid min-h-14 rounded-xl">Email me</a>
          <a href={profile.phoneHref} className="btn mt-2 rounded-xl">{profile.phone}</a>
        </div>
      </dialog>
    </MotionConfig>
  )
}
