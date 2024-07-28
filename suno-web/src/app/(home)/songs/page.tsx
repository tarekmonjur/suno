import {
  ScrollContainerDiv,
  MainContainerContentsDiv,
  MainContainerDiv,
} from '@/components/common/wrappers';
import SearchWithSortby from '@/components/common/SearchWithSortby';
import SideBar from '@/components/common/SideBar';
import BottomMusicPlayer from '@/components/common/BottomMusicPlayer';
import SongCard from '@/components/song';

const Songs = () => {
  return (
    <>
      <MainContainerDiv>
        <SideBar />

        <MainContainerContentsDiv>
          <SearchWithSortby variant={'public-like'} />

          <ScrollContainerDiv variant="songs">
            <SongCard variant="songs" isEdit isOption />
            <SongCard variant="songs" isEdit isOption />
            <SongCard variant="songs" isEdit isOption />
            <SongCard variant="songs" isEdit isOption />
            <SongCard variant="songs" isEdit isOption />
            <SongCard variant="songs" isEdit isOption />
          </ScrollContainerDiv>
        </MainContainerContentsDiv>

        <BottomMusicPlayer />
      </MainContainerDiv>
    </>
  );
};

export default Songs;
