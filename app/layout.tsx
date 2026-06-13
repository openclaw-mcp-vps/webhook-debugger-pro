import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Webhook Debugger Pro — Debug Webhook Failures with Visual Timeline',
  description: 'Capture, inspect, and debug webhook requests with a visual timeline. Full request/response data, retry logic testing, and failure analytics for SaaS developers.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="7bc14fde-7809-4132-bf75-24fcad1081f2"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
