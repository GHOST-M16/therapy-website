import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/Header';
import { BookNowBar } from '@/components/BookNowBar';
import { Footer } from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Platinum Rehab | Physiotherapy & Sports Injury Specialist',
  description:
    'Elite recovery for every body. Manual therapy, movement-based rehab, and sports-specific conditioning. ACL recovery, stroke rehab, post-op care.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans">
        <Header />
        {children}
        <Footer />
        <BookNowBar />
      </body>
    </html>
  );
}
