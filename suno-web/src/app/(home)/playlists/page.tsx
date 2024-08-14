import React from 'react';
import Playlist from './playlist';
import { MusicPlayer } from '@/components/player';
import { MainContainerWrapper, MainWrapper } from '@/components/wrapper';
import { LibrarySideBar } from '@/components/common/sidebar';

const PlaylistPage: React.FC = () => {
  return (
    <>
      <MainWrapper>
        <LibrarySideBar />

        <MainContainerWrapper>
          <Playlist />
        </MainContainerWrapper>

        <MusicPlayer />
      </MainWrapper>
    </>
  );
};  

export default PlaylistPage;
