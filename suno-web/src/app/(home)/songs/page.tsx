import {
  MainWrapper,
  MainContainerWrapper,
  ScrollWrapper,
} from '@/components/wrapper';
import SearchWithSortby from '@/components/common/SearchWithSortby';
import { LibrarySideBar } from '@/components/common/sidebar';
import BottomMusicPlayer from '@/components/common/BottomMusicPlayer';
import SongCard from '@/components/song';

const Songs = () => {
  return (
    <>
      <MainWrapper>
        <LibrarySideBar />

        <MainContainerWrapper>
          <SearchWithSortby variant={'public-like'} />

          <ScrollWrapper variant="songs">
            <SongCard variant="songs" isEdit isOption />
            <SongCard variant="songs" isEdit isOption />
            <SongCard variant="songs" isEdit isOption />
            <SongCard variant="songs" isEdit isOption />
            <SongCard variant="songs" isEdit isOption />
            <SongCard variant="songs" isEdit isOption />
          </ScrollWrapper>
        </MainContainerWrapper>

        <BottomMusicPlayer />
      </MainWrapper>
    </>
  );
};

export default Songs;
