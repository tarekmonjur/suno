import React from 'react';
import Playlist from './playlist';
import { HomeWrapper } from '@/components/wrapper';
// import ShareBox from '@/components/widgets/ShareBox';
import { Metadata } from 'next/types';

export const metadata: Metadata = {
  title: `${process.env.APP_DISPLAY_NAME} | Playlist`,
  description: `${process.env.APP_DISPLAY_NAME}, ai music, songs, playlist, radio`,
};

const PlaylistPage: React.FC = () => {
  return (
    <>
      <HomeWrapper className="!mt-[160px] pb-[30px] xs:!mt-[110px] xs:h-[calc(100vh-110px)] sm:!mt-[110px] sm:h-[calc(100vh-110px)] md:h-[calc(100vh-160px)]">
        <Playlist />
        {/* <ShareBox url="/playlist" /> */}
      </HomeWrapper>
    </>
  );
};

export default PlaylistPage;
