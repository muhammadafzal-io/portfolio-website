import { cn } from "@/lib/utils"

export default function Logo({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#ff5a50] to-[#8d1418] text-base font-bold tracking-tight text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.5),0_6px_24px_rgb(196_38_43/0.55)]",
        className,
      )}
    >
      MA
    </span>
  )
}
