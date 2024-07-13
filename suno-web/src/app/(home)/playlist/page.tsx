import SideBar from '@/components/common/SideBar';
import BottomMusicPlayer from '@/components/common/BottomMusicPlayer';
import '@/app/(home)/style/style.css';
import SearchWithSortby from '@/components/common/SearchWithSortby';
import SunoCard from '@/components/widgets/SunoCard';
import {
  ScrollContainerDiv,
  MainContainerContentsDiv,
  MainContainerDiv,
} from '@/components/ui/wrappers';

const Playlist = () => {
  return (
    <>
      <MainContainerDiv>
        <SideBar />

        <MainContainerContentsDiv>
          <SearchWithSortby variant={'sort'} />

          <ScrollContainerDiv>
            {/* Create Playlist */}
            <SunoCard variant="add-playlist" />

            {/* Follower Card */}
            <SunoCard variant="playlist" />
            <SunoCard variant="playlist" />
            <SunoCard variant="playlist" />
            <SunoCard variant="playlist" />
            <SunoCard variant="playlist" />
            <SunoCard variant="playlist" />
            <SunoCard variant="playlist" />
            <SunoCard variant="playlist" />
            <SunoCard variant="playlist" />
            <SunoCard variant="playlist" />
            <SunoCard variant="playlist" />
            <SunoCard variant="playlist" />
            <SunoCard variant="playlist" />
            <SunoCard variant="playlist" />
            {/* Repeat above block for more cards */}
          </ScrollContainerDiv>
        </MainContainerContentsDiv>

        <BottomMusicPlayer />
      </MainContainerDiv>
    </>
  );
};

export default Playlist;
