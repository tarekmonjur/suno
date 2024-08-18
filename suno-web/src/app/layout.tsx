import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';
import { Toastify } from '@/components/common';

const poppin = Poppins({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  display: 'swap',
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: `${process.env.APP_DISPLAY_NAME}`,
  description:
    'Discover, stream, and create music. Join our community, explore new tracks, and download our app for seamless, on-the-go enjoyment!',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Providers>
      <html lang="en">
        <body id="body" className={`${poppin.className} `}>
          <Toastify />
          {children}
        </body>
      </html>
    </Providers>
  );
}
