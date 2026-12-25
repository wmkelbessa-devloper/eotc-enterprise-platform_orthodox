import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'EOTC Institutional & Development Trust',
  description: 'Constitutional Two-Wing Governance • 100% Digital Transparency',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#F7F3EB] text-[#2A1E17] antialiased">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
