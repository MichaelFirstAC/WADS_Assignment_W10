import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Week 10 Docker Demo',
  description: 'A Next.js app built for the Week 10 Docker and deployment assignment.'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}