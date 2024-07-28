import SideBar from '@/components/common/SideBar';
import BottomMusicPlayer from '@/components/common/BottomMusicPlayer';
import '@/app/(home)/style/style.css';
import SearchWithSortby from '@/components/common/SearchWithSortby';
import Card from '@/components/widgets/Card';
import {
  ScrollContainerDiv,
  MainContainerContentsDiv,
  MainContainerDiv,
} from '@/components/common/wrappers';
import MusicSection from '@/components/common/MusicSection';

const Playlist = () => {
  return (
    <>
      <MainContainerDiv>
        {/* <SideBar /> */}

        <MainContainerContentsDiv>
          <SearchWithSortby variant='default' />

          <ScrollContainerDiv variant='musicsection'>
            {/* Create Playlist */}
            <MusicSection variant='popular'/>
            <MusicSection variant='popular'/>
            <MusicSection variant='popular'/>
            <MusicSection variant='popular'/>


            {/* Follower Card */}
           
            {/* Repeat above block for more cards */}
          </ScrollContainerDiv>
        </MainContainerContentsDiv>

        <BottomMusicPlayer />
      </MainContainerDiv>
    </>
  );
};

export default Playlist;
