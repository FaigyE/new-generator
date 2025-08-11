import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { ReportProvider } from "@/lib/report-context"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Water Installation Report Generator",
  description: "Generate professional water installation reports",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <ReportProvider>{children}</ReportProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
