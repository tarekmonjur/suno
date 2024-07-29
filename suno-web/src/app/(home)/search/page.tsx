import BottomMusicPlayer from '@/components/common/BottomMusicPlayer';
import { ScrollWrapper } from '@/components/wrapper';

import SearchSongs from '@/components/home/SearchSongs';
import SongCard from '@/components/song';
import { HomeWrapper } from '@/components/wrapper';

const Playlist = () => {
  return (
    <>
      <HomeWrapper className="xs:h-[calc(100vh-100px)] sm:h-[calc(100vh-100px)] md:h-[calc(100vh-100px)]">
        <SearchSongs className="xs:mt-5 sm:mt-8 md:mt-10 lg:mt-14" />
        <ScrollWrapper variant="search" className="pb-10">
          <SongCard variant="search" />
          <SongCard variant="search" />
          <SongCard variant="search" />
          <SongCard variant="search" />
          <SongCard variant="search" />
        </ScrollWrapper>
      </HomeWrapper>
      <BottomMusicPlayer />
    </>
  );
};

export default Playlist;
