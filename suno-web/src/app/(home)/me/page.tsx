import React from 'react';
import OwnProfile from './OwnProfile';
import { MainWrapper } from '@/components/wrapper';
import { SettingsSideBar } from '@/components/common/sidebar';
import { Metadata } from 'next/types';

export const metadata: Metadata = {
  metadataBase: new URL(String(process.env.NEXT_PUBLIC_API_URL)),
  applicationName: process.env.APP_DISPLAY_NAME,
  title: `${process.env.APP_DISPLAY_NAME} | Profile`,
  description: `${process.env.APP_DISPLAY_NAME}, ai music, songs, playlist, radio`,
  keywords: `${process.env.APP_DISPLAY_NAME}, ai music, songs, playlist, radio`,
  openGraph: {
    title: `${process.env.APP_DISPLAY_NAME} | Profile`,
    description: `${process.env.APP_DISPLAY_NAME}, ai music, songs, playlist, radio`,
    images: '/img/logo.png',
  },
  twitter: {
    title: `${process.env.APP_DISPLAY_NAME} | Profile`,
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

const OwnProfilePage: React.FC = () => {
  return (
    <>
      <MainWrapper>
        <SettingsSideBar />
        <OwnProfile />
      </MainWrapper>
    </>
  );
};

export default OwnProfilePage;
