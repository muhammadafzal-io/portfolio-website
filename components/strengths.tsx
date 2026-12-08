import { proofPoints } from "@/lib/content"

const round = (n: number) => Math.round(n * 10) / 10

function Waves() {
  const path = (phase: number, height: number) =>
    "M" + Array.from({ length: 61 }, (_, i) => `${i * 8} ${round(60 + Math.sin(i * 0.28 + phase) * height * Math.sin((i / 60) * Math.PI))}`).join("L")
  return (
    <svg viewBox="0 0 480 120" className="w-full" aria-hidden="true">
      {[0, 2.1, 4.2].map((phase, i) => (
        <path key={phase} d={path(phase, 48 - i * 10)} fill="none" stroke={["#ff7a6e", "#e5383b", "#ffb199"][i]} strokeWidth="2" />
      ))}
      <circle cx="320" cy="60" r="5" fill="#ffffff" />
    </svg>
  )
}

function Globe() {
  const dots = []
  for (let lat = -80; lat <= 80; lat += 6) {
    for (let lon = -84; lon <= 84; lon += 6) {
      const a = (lat * Math.PI) / 180
      const b = (lon * Math.PI) / 180
      const land = Math.sin(lon * 0.055 + lat * 0.03) + Math.cos(lat * 0.075 - lon * 0.02) > -0.35
      dots.push(
        <circle
          key={`${lat},${lon}`}
          cx={round(200 + 180 * Math.cos(a) * Math.sin(b))}
          cy={round(200 - 180 * Math.sin(a))}
          r={land ? 2.6 : 1}
          fill={land ? "#ff6a50" : "#9c3a35"}
        />,
      )
    }
  }
  return (
    <svg viewBox="0 0 400 260" className="w-full max-w-md" aria-hidden="true">
      <path d="M8 190A192 192 0 0 1 120 25" fill="none" stroke="#ff5a50" strokeWidth="2" />
      {dots}
    </svg>
  )
}

function Platforms() {
  return (
    <div className="flex justify-center gap-3 py-6" aria-hidden="true">
      {["Fintech", "BNPL", "Education", "Hiring", "SaaS"].map((name, i) => (
        <span
          key={name}
          className={`grid h-28 flex-1 place-items-center rounded-xl border border-white/20 text-sm font-medium [writing-mode:vertical-rl] sm:h-32 sm:[writing-mode:horizontal-tb] ${i === 2 ? "bg-crimson shadow-[0_0_40px_#e5383b]" : "bg-gradient-to-br from-[#3a3131] to-[#171212]"}`}
        >
          {name}
        </span>
      ))}
    </div>
  )
}

function Years() {
  return (
    <div className="flex h-24 items-end gap-2" aria-hidden="true">
      {Array.from({ length: 24 }, (_, i) => (
        <span key={i} className="flex-1 rounded-t bg-gradient-to-t from-[#5a0f12] to-[#ff5a50]" style={{ height: `${16 + i * 3.6}%` }} />
      ))}
    </div>
  )
}

export default function Strengths() {
  const [years, platforms, payments, users] = proofPoints
  const tiles = [
    { ...platforms, Visual: Platforms },
    { ...payments, Visual: Waves },
    { ...years, Visual: Years },
    { ...users, Visual: Globe },
  ]

  return (
    <section className="section">
      <div className="shell">
        <h2 className="section-title">
          Why teams
          <br />
          work with me
        </h2>
        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {tiles.map(({ value, label, Visual }) => (
            <div key={value} className="panel flex flex-col justify-between gap-8 overflow-hidden p-6 sm:p-9">
              <div className="grid flex-1 place-items-center [&>*]:w-full [&>svg]:mx-auto">
                <Visual />
              </div>
              <div>
                <h3 className="text-3xl font-semibold tracking-tight sm:text-4xl">{value}</h3>
                <p className="mt-1 text-lg text-white/85">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
