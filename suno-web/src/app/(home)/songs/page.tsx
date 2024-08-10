import { MainWrapper } from '@/components/wrapper';
import { LibrarySideBar } from '@/components/common/sidebar';
import SongsPage from './songs';
import { MusicPlayer } from '@/components/player';

const Songs = () => {
  return (
    <>
      <MainWrapper>
        <LibrarySideBar />
        <SongsPage />
        <MusicPlayer />
      </MainWrapper>
    </>
  );
};

export default Songs;
