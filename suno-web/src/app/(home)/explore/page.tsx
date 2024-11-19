import React from 'react';
import Explore from './Explore';
import { Metadata } from 'next/types';
// import ShareBox from '@/components/widgets/ShareBox';

export const metadata: Metadata = {
  metadataBase: new URL(String(process.env.NEXT_PUBLIC_API_URL)),
  applicationName: process.env.APP_DISPLAY_NAME,
  title: `${process.env.APP_DISPLAY_NAME} | Explore`,
  description: `${process.env.APP_DISPLAY_NAME}, explore ai music, explore ai songs, explore ai playlist, explore ai radio`,
  keywords: `${process.env.APP_DISPLAY_NAME}, explore ai music, explore ai songs, explore ai playlist, explore ai radio`,
  openGraph: {
    title: `${process.env.APP_DISPLAY_NAME} | Explore`,
    description: `${process.env.APP_DISPLAY_NAME}, explore ai music, explore ai songs, explore ai playlist, explore ai radio`,
    images: '/img/logo.png',
  },
  twitter: {
    title: `${process.env.APP_DISPLAY_NAME} | Explore`,
    description: `${process.env.APP_DISPLAY_NAME}, explore ai music, explore ai songs, explore ai playlist, explore ai radio`,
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

const ExplorePage: React.FC = () => {
  return (
    <>
      <Explore />
      {/* <ShareBox url="/explore" /> */}
    </>
  );
};

export default ExplorePage;
