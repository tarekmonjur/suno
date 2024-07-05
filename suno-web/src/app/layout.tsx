import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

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
    <html lang="en" >
      <body className={`${inter.className} `}>
        <div className='text-black flex justify-center bg-white'>
          {children}
        </div>
      </body>
    </html>
  );
}
