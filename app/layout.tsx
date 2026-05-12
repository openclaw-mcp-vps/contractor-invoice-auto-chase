import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "InvoiceChase – Auto-follow up on unpaid invoices",
  description: "Automatically sends polite follow-up emails for overdue invoices using AI to craft contextual messages based on client relationship and payment history."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="31b1fa3f-f70c-43dc-ba64-5a16a95224b6"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
