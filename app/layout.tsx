import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Indian Army Shadow Art',
  description: 'A gallery of shadow-themed Indian Army vector designs',
  openGraph: {
    title: 'Indian Army Shadow Art',
    description: 'Shadow-themed Indian Army vector designs with export',
    url: 'https://agentic-4c9cd4f4.vercel.app',
    siteName: 'Indian Army Shadow Art',
    type: 'website'
  },
  metadataBase: new URL('https://agentic-4c9cd4f4.vercel.app')
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {children}
      </body>
    </html>
  );
}
