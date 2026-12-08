import { skillGroups } from "@/lib/content"
import { cn } from "@/lib/utils"

// Column spans in a 6-column grid, in group order
const spans = [4, 2, 3, 3, 2, 2, 2, 3, 3, 3, 3]
const spanClass: Record<number, string> = { 2: "lg:col-span-2", 3: "lg:col-span-3", 4: "lg:col-span-4" }

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="shell">
        <h2 className="section-title">Skills &amp; technologies</h2>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {skillGroups.map((group, i) => (
            <div
              key={group.name}
              className={cn(
                "rounded-2xl p-6 sm:p-8",
                spanClass[spans[i]],
                i === 0 ? "wall overflow-hidden sm:col-span-2 [&_li]:!border-white/70 [&_li]:bg-[#3d0709]/70" : i % 3 === 0 ? "panel" : "border border-white/10 bg-card",
              )}
            >
              <h3 className={cn("font-semibold tracking-tight", i === 0 ? "w-fit rounded-lg bg-[#3d0709]/70 px-3 py-1 text-3xl" : "text-xl")}>{group.name}</h3>
              <ul className="chips mt-5">
                {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
