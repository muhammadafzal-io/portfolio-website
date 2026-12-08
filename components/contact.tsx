"use client"

import type React from "react"
import { profile } from "@/lib/content"

const field =
  "mt-2 w-full rounded-xl border-2 border-white/50 bg-transparent px-4 py-3 text-white focus:border-ember focus:outline-none"

export default function Contact() {
  // There is no mail backend, so hand the message to the visitor's email app
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const subject = encodeURIComponent(`Portfolio message from ${data.get("name")}`)
    const body = encodeURIComponent(String(data.get("message")))
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  const link = "inline-flex min-h-11 items-center break-all text-base sm:text-lg font-semibold underline decoration-2 underline-offset-4 hover:decoration-4"

  return (
    <section id="contact" className="py-24 sm:py-32 relative isolate overflow-hidden">
      <div className="hero-glow -z-10" aria-hidden="true" />
      <div className="shell grid gap-x-16 gap-y-12 lg:grid-cols-2">
        <div>
          <h2 className="text-[clamp(2.75rem,6vw,4.75rem)] leading-[1.05] tracking-[-0.04em]">Let&apos;s build something</h2>
          <p className="mt-6 max-w-md text-lg">
            Have a project or a role in mind? Email, call or message me on LinkedIn.
          </p>
          <ul className="mt-6">
            <li><a href={`mailto:${profile.email}`} className={link}>{profile.email}</a></li>
            <li><a href={profile.phoneHref} className={link}>{profile.phone}</a></li>
            <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={link}>LinkedIn</a></li>
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 self-start rounded-2xl border border-white/20 bg-[#111111] p-6 text-white sm:p-10">
          <label className="block font-semibold">
            Your name
            <input name="name" required autoComplete="name" className={field} />
          </label>
          <label className="block font-semibold">
            Message
            <textarea name="message" required rows={5} className={field} />
          </label>
          <button type="submit" className="btn btn-solid">
            Open in email app
          </button>
          <p className="text-sm font-medium text-white">Your email app opens with this message ready to send.</p>
        </form>
      </div>
    </section>
  )
}
