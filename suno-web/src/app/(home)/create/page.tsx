import React from 'react';
import CreateInput from '@/components/common/CreateInput';
import BottomMusicPlayer from '@/components/common/BottomMusicPlayer';
import MusicSection from '@/components/common/MusicSection';
import { CreateSideBar } from '@/components/common/sidebar';
import {
  MainWrapper,
  MainContainerWrapper,
  ScrollWrapper,
} from '@/components/wrapper';

const CreatePage = (): React.ReactElement => {
  return (
    <>
      <MainWrapper>
        <CreateSideBar />

        <MainContainerWrapper>
          <CreateInput />

          <ScrollWrapper variant="songs">
            <MusicSection variant="popular" />
            <MusicSection variant="recent" isEdit />
            <MusicSection variant="popular" />
          </ScrollWrapper>

        </MainContainerWrapper>

        <BottomMusicPlayer />
      </MainWrapper>
    </>
  );
};

export default CreatePage;
