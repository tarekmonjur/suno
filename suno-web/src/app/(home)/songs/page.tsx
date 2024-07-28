import {
  ScrollContainerDiv,
  MainContainerContentsDiv,
  MainContainerDiv,
} from '@/components/common/wrappers';
import SearchWithSortby from '@/components/common/SearchWithSortby';
import Card from '@/components/widgets/Card';
import MusicSection from '@/components/common/MusicSection';

import SideBar from '@/components/common/SideBar';
import BottomMusicPlayer from '@/components/common/BottomMusicPlayer';
import CreateInput from '@/components/common/CreateInput';

const Songs = () => {
  return (
   
    <>
    <MainContainerDiv>
      <SideBar />

      <MainContainerContentsDiv>
        <SearchWithSortby variant={'public-like'} />

        <ScrollContainerDiv variant='musicsection'>
          {/* Create Playlist */}
          {/* <MusicSection isEdit/> */}
          <MusicSection variant='popular' isEdit/>
          <MusicSection variant='popular' isEdit/>
          <MusicSection variant='popular' isEdit/>


          {/* Follower Card */}
         
          {/* Repeat above block for more cards */}
        </ScrollContainerDiv>
      </MainContainerContentsDiv>

      <BottomMusicPlayer />
    </MainContainerDiv>
  </>
  );
};

export default Songs;
