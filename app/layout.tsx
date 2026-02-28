import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
});

export const metadata: Metadata = {
  title: 'Reliance Care Solutions | Compassionate Home Care & Youth Services',
  description: 'Providing trusted home care, youth programs, and respite services in Northwest Ohio. We focus on trust, reliability, and community-driven support.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased text-slate-900 bg-white" suppressHydrationWarning>
        <Navbar />
        <main>{children}</main>
        
        {/* Mobile Sticky CTA */}
        <div className="lg:hidden fixed bottom-6 left-6 right-6 z-40">
          <Link href="/intake" className="btn-secondary w-full shadow-2xl py-4 flex items-center justify-center gap-2">
            Get Started <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        <Footer />
      </body>
    </html>
  );
}
