import React from 'react';
import CreateInput from '@/components/common/CreateInput';
import BottomMusicPlayer from '@/components/common/BottomMusicPlayer';
import MusicSection from '@/components/common/MusicSection';
import SideBar from '@/components/common/SideBar';
import {
  MainContainerContentsDiv,
  MainContainerDiv,
  ScrollContainerDiv,
} from '@/components/common/wrappers';

const CreateSection = (): React.ReactElement => {
  return (
    <>
      <MainContainerDiv>
        <SideBar />

        <MainContainerContentsDiv>
          {/* <SearchWithSortby variant={'sort'} /> */}
          <CreateInput />

          {/* <MainMusicSection> */}
          {/* Create Playlist */}
          <ScrollContainerDiv variant="musicsection">
            <MusicSection variant="popular" />
            <MusicSection variant="recent" isEdit />
            <MusicSection variant="popular" />
          </ScrollContainerDiv>

          {/* Repeat above block for more cards */}
          {/* </MainMusicSection> */}
        </MainContainerContentsDiv>

        <BottomMusicPlayer />
      </MainContainerDiv>
    </>
  );
};

export default CreateSection;
