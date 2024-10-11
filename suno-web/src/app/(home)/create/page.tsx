import React from 'react';
import CreateInput from '@/components/common/CreateInput';
import { CreateSideBar } from '@/components/common/sidebar';
import { MainWrapper, MainContainerWrapper } from '@/components/wrapper';
import SongsPage from './songs';
import { Metadata } from 'next/types';

export const metadata: Metadata = {
  metadataBase: new URL(String(process.env.NEXT_PUBLIC_API_URL)),
  applicationName: process.env.APP_DISPLAY_NAME,
  title: `${process.env.APP_DISPLAY_NAME} | Create`,
  description: `${process.env.APP_DISPLAY_NAME}, ai music, songs, playlist, radio`,
  keywords: `${process.env.APP_DISPLAY_NAME}, ai music, songs, playlist, radio`,
  openGraph: {
    title: `${process.env.APP_DISPLAY_NAME} | Create`,
    description: `${process.env.APP_DISPLAY_NAME}, ai music, songs, playlist, radio`,
    images: '/img/logo.png',
  },
  twitter: {
    title: `${process.env.APP_DISPLAY_NAME} | Create`,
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

const CreatePage = (): React.ReactElement => {
  return (
    <>
      <MainWrapper>
        <div className="w-full justify-center xs:flex sm:flex md:hidden">
          <CreateInput />
        </div>

        <CreateSideBar />

        <MainContainerWrapper className="xs:p-3 xs:pt-3 sm:p-4 md:w-[70%] lg:w-[80%]">
          <div className="xs:hidden sm:hidden md:flex">
            <CreateInput />
          </div>
          <SongsPage />
        </MainContainerWrapper>
      </MainWrapper>
    </>
  );
};

export default CreatePage;
