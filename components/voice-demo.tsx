"use client"

import { useEffect, useState } from "react"
import { Pause, Play, RotateCcw } from "lucide-react"
import { cn } from "@/lib/utils"

type Turn =
  | { kind: "caller" | "agent"; text: string }
  | { kind: "tool"; call: string; result: string }

const turns: Turn[] = [
  { kind: "caller", text: "Hi, can I get a facial on Thursday afternoon?" },
  { kind: "tool", call: 'check_availability("facial", "Thu")', result: "2:30 PM, 4:00 PM" },
  { kind: "agent", text: "I have 2:30 or 4:00 on Thursday. Which works better?" },
  { kind: "caller", text: "Four, please." },
  { kind: "tool", call: 'book_appointment("Thu 4:00 PM")', result: "confirmed" },
  { kind: "agent", text: "Done. You're booked for Thursday at 4:00." },
]

// Fixed heights, so server and client render the same waveform
const bars = Array.from({ length: 40 }, (_, i) =>
  Math.round(28 + 72 * Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.23))),
)

export default function VoiceDemo() {
  const [step, setStep] = useState(1)
  const [playing, setPlaying] = useState(true)
  const done = step >= turns.length

  useEffect(() => {
    if (!playing || done) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const timer = setTimeout(() => setStep(reduced ? turns.length : step + 1), reduced ? 0 : 1900)
    return () => clearTimeout(timer)
  }, [playing, done, step])

  const speaking = playing && !done && turns[step - 1].kind !== "tool"

  const toggle = () => {
    if (done) {
      setStep(1)
      setPlaying(true)
    } else {
      setPlaying(!playing)
    }
  }

  const Icon = done ? RotateCcw : playing ? Pause : Play
  const label = done ? "Replay" : playing ? "Pause" : "Play"

  return (
    <figure className="rounded-2xl border border-white/20 bg-[#111111] p-5 text-white  sm:p-7">
      <figcaption className="flex items-center justify-between gap-4">
        <div>
          <p className="font-display text-lg font-semibold">Voice booking agent</p>
          <p className="text-sm text-white/70">Scripted demo of how a call works</p>
        </div>
        <button
          type="button"
          onClick={toggle}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white/10 px-4 text-sm font-semibold transition-colors hover:bg-white/20"
        >
          <Icon className="size-4" aria-hidden="true" />
          {label}
        </button>
      </figcaption>

      <div className={cn("my-6 flex h-16 items-center gap-[3px]", speaking && "wave-on")} aria-hidden="true">
        {bars.map((height, i) => (
          <span
            key={i}
            className="wave-bar flex-1 rounded-full bg-[#e5383b]"
            style={{ height: `${height}%`, animationDelay: `${-((i * 37) % 90) / 100}s` }}
          />
        ))}
      </div>

      {/* Every turn keeps its space, so the panel never changes height */}
      <ol className="space-y-3">
        {turns.map((turn, i) => (
          <li
            key={i}
            className={cn(
              "transition-all duration-500 motion-reduce:transition-none",
              i < step ? "opacity-100" : "translate-y-2 opacity-0",
              turn.kind === "caller" && "flex justify-end",
            )}
          >
            {turn.kind === "tool" ? (
              <div className="flex flex-wrap gap-x-2 border-l-2 border-[#e5383b] pl-3 font-mono text-[13px] leading-relaxed">
                <code className="break-all text-white/80">{turn.call}</code>
                <span className="text-ember">→ {turn.result}</span>
              </div>
            ) : (
              <p
                className={cn(
                  "w-fit max-w-[85%] rounded-2xl px-4 py-2.5 text-[15px] leading-snug",
                  turn.kind === "caller" ? "rounded-br-md bg-white text-[#111111]" : "rounded-bl-md bg-crimson",
                )}
              >
                <span className="sr-only">{turn.kind === "caller" ? "Caller: " : "Agent: "}</span>
                {turn.text}
              </p>
            )}
          </li>
        ))}
      </ol>
    </figure>
  )
}
