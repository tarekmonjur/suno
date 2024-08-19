import React from 'react';
import Playlist from './playlist';
import { HomeWrapper } from '@/components/wrapper';

const PlaylistPage: React.FC = () => {
  return (
    <>
      <HomeWrapper className="!mt-[160px] pb-[30px] xs:h-[calc(100vh-160px)] sm:h-[calc(100vh-160px)] md:h-[calc(100vh-160px)]">
        <Playlist />
      </HomeWrapper>
    </>
  );
};

export default PlaylistPage;
