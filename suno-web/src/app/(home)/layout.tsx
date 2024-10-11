import type { Metadata } from 'next';
import MainNavbar from '@/components/common/nav/MainNavbar';
import '@/app/globals.css';
import { MusicPlayer } from '@/components/player';

export const metadata: Metadata = {
  metadataBase: new URL(String(process.env.NEXT_PUBLIC_API_URL)),
  applicationName: process.env.APP_DISPLAY_NAME,
  title: `${process.env.APP_DISPLAY_NAME} | Home`,
  description: `${process.env.APP_DISPLAY_NAME}, ai music, songs, playlist, radio`,
  keywords: `${process.env.APP_DISPLAY_NAME}, ai music, songs, playlist, radio`,
  openGraph: {
    title: `${process.env.APP_DISPLAY_NAME} | Home`,
    description: `${process.env.APP_DISPLAY_NAME}, ai music, songs, playlist, radio`,
    images: '/img/logo.png',
  },
  twitter: {
    title: `${process.env.APP_DISPLAY_NAME} | Home`,
    description: `${process.env.APP_DISPLAY_NAME}, ai music, songs, playlist, radio`,
    images: [process.env.NEXT_PUBLIC_API_URL + '/img/logo.png'],
  },
  robots: {
    index: false,
    follow: true,
    googleBot: {
      index: true,
      follow: false,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <MainNavbar />
      {children}
      <MusicPlayer className="z-50" />
    </>
  );
}
