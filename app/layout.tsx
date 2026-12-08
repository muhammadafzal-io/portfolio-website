import type React from "react"
import type { Metadata } from "next"
import { JetBrains_Mono, Poppins } from "next/font/google"
import "./globals.css"
import { profile } from "@/lib/content"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
})

const code = JetBrains_Mono({ subsets: ["latin"], variable: "--font-code" })

export const metadata: Metadata = {
  title: `${profile.name} - ${profile.title}`,
  description: profile.summary,
  icons: { icon: "/icone.png" },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`dark ${poppins.variable} ${code.variable}`} data-scroll-behavior="smooth">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
