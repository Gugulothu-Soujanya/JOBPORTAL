import { Analytics } from '@vercel/analytics/next';
import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Job-portal',
  description: 'Created by SheSpark Team',
  generator: 'Digital Job Portal.app',
  icons: {
    icon: [
      {
        url: '/ic-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/ico-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icn.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/aple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
