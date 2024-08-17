import React from 'react';
import Playlist from './playlist';
import { HomeWrapper } from '@/components/wrapper';

const PlaylistPage: React.FC = () => {
  return (
    <>
      <HomeWrapper className="mt-[161px] pb-[30px] xs:h-[calc(100vh-161px)] sm:h-[calc(100vh-161px)] md:h-[calc(100vh-161px)]">
        <Playlist />
      </HomeWrapper>
    </>
  );
};

export default PlaylistPage;
