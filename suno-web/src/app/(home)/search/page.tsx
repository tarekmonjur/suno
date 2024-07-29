import BottomMusicPlayer from '@/components/common/BottomMusicPlayer';
import '@/app/(home)/style/style.css';
import { ScrollContainerDiv } from '@/components/common/wrappers';

import SearchSongs from '@/components/home/SearchSongs';
import SongCard from '@/components/song';
import { HomeWrapper } from '@/components/wrapper';

const Playlist = () => {
  return (
    <>
      <HomeWrapper className="xs:h-[calc(100vh-100px)] sm:h-[calc(100vh-100px)] md:h-[calc(100vh-100px)]">
        <SearchSongs className="xs:mt-5 sm:mt-8 md:mt-10 lg:mt-14" />
        <ScrollContainerDiv variant="search" className="pb-10">
          <SongCard variant="search" />
          <SongCard variant="search" />
          <SongCard variant="search" />
          <SongCard variant="search" />
          <SongCard variant="search" />
        </ScrollContainerDiv>
      </HomeWrapper>
      <BottomMusicPlayer />
    </>
  );
};

export default Playlist;
