"use client"

import { useEffect, useState } from "react"
import { Check, Copy } from "lucide-react"
import { profile } from "@/lib/content"

export function CopyEmail() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
    } catch {
      return // Clipboard blocked; the address beside the button is still a link
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const Icon = copied ? Check : Copy
  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/30 px-4 text-sm font-medium transition-colors hover:border-white hover:bg-white/10"
    >
      <Icon className="size-4" aria-hidden="true" />
      <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
    </button>
  )
}

const clock = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Karachi" })

export function LocalTime() {
  const [time, setTime] = useState("")

  useEffect(() => {
    const tick = () => setTime(clock.format(new Date()))
    const first = setTimeout(tick, 0)
    const timer = setInterval(tick, 15000)
    return () => {
      clearTimeout(first)
      clearInterval(timer)
    }
  }, [])

  // Empty on the server, which can't know when the page will be read
  return <>{time && `${time} local time`}</>
}
