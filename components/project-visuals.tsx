// Small illustrations of how each featured project works, using sample data.

export function GuardrailVisual() {
  return (
    <div role="img" aria-label="Example: an AI rewrite that drops the price is rejected, and the scripted reply is sent instead." className="w-full space-y-4 text-base leading-snug text-white">
      <div className="max-w-[92%] rounded-2xl rounded-bl-md border border-white/30 p-4">
        <p className="mb-1 text-sm font-semibold">AI rewrite</p>
        <p className="text-white/80 line-through decoration-[#ff5a50] decoration-2">Dr. Lee would love to see Bella at 3:15!</p>
      </div>
      <p className="w-fit rounded-full bg-crimson px-4 py-1.5 text-sm font-semibold text-white">Rejected: the price is missing</p>
      <div className="ml-auto max-w-[92%] rounded-2xl rounded-br-md bg-white p-4 text-[#111111]">
        <p className="mb-1 text-sm font-semibold">Sent to the owner</p>
        <p>
          <mark className="bg-[#ffc9c3]">Dr. Lee</mark> can see Bella at <mark className="bg-[#ffc9c3]">3:15 PM</mark>. The visit is <mark className="bg-[#ffc9c3]">$65</mark>.
        </p>
      </div>
    </div>
  )
}

const stages = ["Scrape site", "Gather context", "Research keywords", "Write article", "Review quality", "Create images", "Publish"]

export function PipelineVisual() {
  return (
    <ol className="w-full space-y-1.5" aria-label="Pipeline stages">
      {stages.map((stage, i) => (
        <li
          key={stage}
          className={`rounded-full px-5 py-1.5 text-sm font-semibold ${i === stages.length - 1 ? "bg-crimson text-white" : "bg-[#2c2525] text-white"}`}
          style={{ width: `${58 + i * 7}%` }}
        >
          {stage}
        </li>
      ))}
    </ol>
  )
}

const rule = [
  ["Trigger", "Facial completed"],
  ["Wait", "14 days"],
  ["Audience", "First-time clients"],
  ["Action", "Send check-in email"],
]

export function RuleVisual() {
  return (
    <div role="img" aria-label="Example: a plain-English sentence becomes a structured rule with a trigger, wait, audience and action." className="w-full">
      <p className="text-xl font-semibold leading-snug text-white">“Two weeks after a facial, email first-time clients to check in.”</p>
      <div className="mt-4 space-y-1.5">
        {rule.map(([key, value]) => (
          <div key={key} className="flex flex-wrap justify-between gap-x-4 rounded-2xl bg-white px-4 py-2 text-sm text-[#111111]">
            <span>{key}</span>
            <span className="font-semibold">{value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function WaveVisual() {
  return (
    <svg viewBox="0 0 320 200" className="max-h-64 w-full" role="img" aria-label="Waveform of a caller and the agent taking turns">
      {Array.from({ length: 27 }, (_, i) => {
        const height = Math.round(18 + 170 * Math.abs(Math.sin(i * 0.8) * Math.sin(i * 0.27 + 0.4)))
        return <rect key={i} x={i * 12} y={100 - height / 2} width={7} height={height} rx={3.5} fill={i < 9 || i > 18 ? "#ffffff" : "#ff5a50"} />
      })}
    </svg>
  )
}
