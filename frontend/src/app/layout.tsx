import type { Metadata } from 'next'
import './globals.css'
// Option 1: Use a relative path if the file exists at src/components/providers.tsx
import { Providers } from '../components/providers'

// Option 2: If you want to use the '@' alias, ensure your tsconfig.json and next.config.js
export const metadata: Metadata = {
  title: 'thrift-nepal-frontend',
  description: 'Lovable Generated Project',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}