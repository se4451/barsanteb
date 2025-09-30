import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "برسان طب",
  description:
    "پلتفرمی همه‌کاره که پزشکان متخصص، داروهای گیاهی، ابزارهای سلامت مبتنی بر هوش مصنوعی و راه‌حل‌های طبیعی را برای سفر سلامتی شما ترکیب می‌کند.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body className="font-sans">
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
