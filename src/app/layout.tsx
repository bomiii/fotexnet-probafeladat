import './globals.css';
import { Lato } from 'next/font/google';

const lato = Lato({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-lato',
});

import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hu" className={lato.variable}>
      <body className="flex min-h-screen flex-col">

        <Header />

        <main className="flex-1">{children}</main>

        <Footer />

      </body>
    </html>
  );
}
