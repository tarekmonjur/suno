import React from 'react';
import CreateInput from '@/components/common/CreateInput';
import BottomMusicPlayer from '@/components/common/BottomMusicPlayer';
import MusicSection from '@/components/common/MusicSection';
import SideBar from '@/components/common/SideBar';
import { MainContainerContentsDiv, MainContainerDiv, ScrollContainerDiv } from '@/components/ui/wrappers';

const CreateSection = (): React.ReactElement => {
  return (
    <>
        <div className='w-full flex justify-center gap-2 bg-[#F5F5F5]'>
          <SideBar varient/>
        <div className='xs:ml-3 xs:mr-3 mt-[85px]  xs:w-380px sm:w-[480px] md:w-[768] lg:w-[80%] xl:w-[80%] 2xl:w-[1440px] flex flex-col pb-20 z-30 mt-[20px]'>
          {/* <SearchWithSortby variant={'sort'} /> */}
          <CreateInput />

          {/* <MainMusicSection> */}
            {/* Create Playlist */}
         <ScrollContainerDiv variant='musicsection'>
         <MusicSection variant='popular'/>
          <MusicSection variant='recent'/>
          <MusicSection variant='popular'/>
          <MusicSection variant='popular'/>
          <MusicSection variant='popular'/>

          
         </ScrollContainerDiv>

            {/* Repeat above block for more cards */}
          {/* </MainMusicSection> */}
        </div>

        <BottomMusicPlayer />
      </div>
    </>
  );
};

export default CreateSection;
