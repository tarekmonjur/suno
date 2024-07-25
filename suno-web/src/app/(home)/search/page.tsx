
import BottomMusicPlayer from '@/components/common/BottomMusicPlayer';
import '@/app/(home)/style/style.css';
import SearchWithSortby from '@/components/common/SearchWithSortby';
import {
  ScrollContainerDiv,
} from '@/components/ui/wrappers';
import MusicSection from '@/components/common/MusicSection';

const Search = () => {
  return (
    <>
      {/* <MainContainerDiv> */}
      <div className='w-full flex justify-center gap-2 bg-[#F5F5F5]'>
      <div className='xs:ml-3 xs:mr-3 mt-[85px] xs:w-380px sm:w-[480px] md:w-[768] lg:w-[80%] xl:w-[80%] 2xl:w-[1440px] flex flex-col pb-20 z-30 mt-[20px]'>
        {/* <SideBar /> */}

        {/* <MainContainerContentsDiv fullWidth className='2xl-w-[1440px]'> */}
          <SearchWithSortby variant='default' />

          <ScrollContainerDiv variant='musicsection'>
            {/* Create Playlist */}
            <MusicSection variant='popular' isEdit isPerson  />
            <MusicSection variant='popular' isEdit isPerson />
            <MusicSection variant='popular' isEdit isPerson/>
            <MusicSection variant='popular' isEdit isPerson />


            {/* Follower Card */}
           
            {/* Repeat above block for more cards */}
          </ScrollContainerDiv>
          </div>
        {/* </MainContainerContentsDiv> */}
      </div>  

        <BottomMusicPlayer />
      {/* </MainContainerDiv> */}
    </>
  );
};

export default Search;
