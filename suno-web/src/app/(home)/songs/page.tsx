import {
  ScrollContainerDiv,
  MainContainerContentsDiv,
  MainContainerDiv,
} from '@/components/ui/wrappers';
import SearchWithSortby from '@/components/common/SearchWithSortby';
import MusicSection from '@/components/common/MusicSection';

import SideBar from '@/components/common/SideBar';
import BottomMusicPlayer from '@/components/common/BottomMusicPlayer';


const Songs = () => {
  return (

    <>
      <div className='w-full flex justify-center gap-2 bg-[#F5F5F5]'>
        <SideBar/>
      <div className='xs:ml-3 xs:mr-3 mt-[85px]  xs:w-380px sm:w-[480px] md:w-[768] lg:w-[80%] xl:w-[80%] 2xl:w-[1440px] flex flex-col pb-20 z-30 mt-[20px]'>
          <SearchWithSortby variant={'public-like'} />

          <ScrollContainerDiv variant='musicsection'>
            {/* Create Playlist */}
            {/* <MusicSection isEdit/>  */}
            <MusicSection variant='popular' isEdit />
            <MusicSection variant='popular' isEdit />
            <MusicSection variant='popular' isEdit />
            <MusicSection variant='popular' isEdit />
            <MusicSection variant='popular' isEdit />



            {/* Follower Card */}

            {/* Repeat above block for more cards */}
          </ScrollContainerDiv>
        </div>

        <BottomMusicPlayer />
      </div>
    </>
  );
};

export default Songs;
