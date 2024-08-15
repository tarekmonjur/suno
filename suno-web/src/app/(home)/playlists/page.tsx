import React from 'react';
import Playlist from './playlist';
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
      </MainWrapper>
    </>
  );
};

export default PlaylistPage;
