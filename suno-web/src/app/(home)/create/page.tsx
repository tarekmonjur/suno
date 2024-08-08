import React from 'react';
import CreateInput from '@/components/common/CreateInput';
import BottomMusicPlayer from '@/components/common/BottomMusicPlayer';
import { CreateSideBar } from '@/components/common/sidebar';
import {
  MainWrapper,
  MainContainerWrapper,
  ScrollWrapper,
} from '@/components/wrapper';
import SongCard from '@/components/song/songs';

const CreatePage = (): React.ReactElement => {
  return (
    <>
      <MainWrapper>
        <div className="w-full justify-center xs:flex sm:flex md:hidden">
          {/* <CreateInput /> */}
        </div>

        <CreateSideBar />

        <MainContainerWrapper className="xs:p-3 xs:pt-3 sm:p-4 md:w-[70%] lg:w-[80%]">
          <div className="xs:hidden sm:hidden md:flex">
            <CreateInput />
          </div>
          <ScrollWrapper variant="create">
            <SongCard variant="create" />
            <SongCard variant="create" />
            <SongCard variant="create" />
            <SongCard variant="create" />
            <SongCard variant="create" />
          </ScrollWrapper>
        </MainContainerWrapper>

        <BottomMusicPlayer />
      </MainWrapper>
    </>
  );
};

export default CreatePage;
