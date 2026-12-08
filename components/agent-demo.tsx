import VoiceDemo from "@/components/voice-demo"

export default function AgentDemo() {
  return (
    <section className="section">
      <div className="shell">
        <h2 className="section-title text-center">
          Watch an AI agent
          <br />
          book an appointment
        </h2>
        <div className="wall mt-14 overflow-hidden rounded-2xl px-4 py-12 sm:px-10 sm:py-20">
          <div className="mx-auto max-w-2xl">
            <VoiceDemo />
          </div>
        </div>
      </div>
    </section>
  )
}
