import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const jetBrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  title: 'Aniket Raj | Kotlin Full Stack Engineer',
  description: 'Crafting scalable mobile experiences with clean architecture and thoughtful design.',
  metadataBase: new URL('https://aniketraj.dev'),
  openGraph: {
    title: 'Aniket Raj | Kotlin Full Stack Engineer',
    description: 'Crafting scalable mobile experiences with clean architecture and thoughtful design.',
    type: 'website',
    url: 'https://aniketraj.dev',
    siteName: 'Aniket Raj Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aniket Raj | Kotlin Full Stack Engineer',
    description: 'Crafting scalable mobile experiences with clean architecture and thoughtful design.',
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetBrains.variable} min-h-screen bg-[#09090B] text-[#FAFAFA] antialiased`}>{children}</body>
    </html>
  );
}
