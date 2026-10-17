import type { Metadata } from 'next';

import { site } from '@/content/site';

import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  authors: [{ name: site.author }],
  openGraph: {
    type: 'website',
    url: '/',
    title: site.title,
    description: site.description,
    siteName: site.author,
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
