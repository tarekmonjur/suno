import React from 'react';
import Playlist from './playlist';
import { MainContainerWrapper, MainWrapper } from '@/components/wrapper';
import { LibrarySideBar } from '@/components/common/sidebar';
import { Metadata } from 'next/types';

export const metadata: Metadata = {
  title: `${process.env.APP_DISPLAY_NAME} | Playlists`,
  description: `${process.env.APP_DISPLAY_NAME}, ai music, songs, playlist, radio`,
};

const PlaylistPage: React.FC = () => {
  return (
    <>
      <MainWrapper>
        <LibrarySideBar />

        <MainContainerWrapper>
          <Playlist />
        </MainContainerWrapper>
      </MainWrapper>
    </>
  );
};

export default PlaylistPage;
